import { HttpErrorResponse, HttpRequest } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import {
  MockFeatureTogglesController,
  provideMockFeatureToggles,
} from '../../../../features-config/feature-toggles/testing/mock-feature-toggles';
import { GlobalMessageService } from '../../../facade';
import { GlobalMessageType } from '../../../models/global-message.model';
import { HttpResponseStatus } from '../../../models/response-status.model';
import { BadRequestHandler } from './bad-request.handler';

const MockRequest = {
  url: 'https://electronics-spa/occ/user/password',
} as HttpRequest<any>;

const MockRequestEmailChange = {
  url: 'https://electronics-spa/occ/user/email',
} as HttpRequest<any>;

const MockRandomResponse = {} as HttpErrorResponse;

const MockBadPasswordRequest = {
  body: {
    get(_grant_type) {
      return 'password';
    },
  },
} as HttpRequest<any>;

const MockBadPasswordResponse = {
  url: 'https://server.com/authorizationserver/oauth/token',
  error: {
    error: 'invalid_grant',
    error_description: 'Bad password',
  },
} as HttpErrorResponse;

const MockExpiredPasswordResponse = {
  url: 'https://server.com/authorizationserver/oauth/token',
  error: {
    error: 'invalid_grant',
    error_description: 'Password expired for the user: John Doe',
  },
} as HttpErrorResponse;

const MockDisabledUserResponse = {
  url: 'https://server.com/authorizationserver/oauth/token',
  error: {
    error: 'invalid_grant',
    error_description: 'User is disabled',
  },
} as HttpErrorResponse;

const MockJaloErrorResponse = {
  error: {
    errors: [
      {
        type: 'JaloObjectNoLongerValidError',
      },
    ],
  },
} as HttpErrorResponse;

const MockBadLoginResponse = {
  error: {
    errors: [
      {
        type: 'PasswordMismatchError',
      },
    ],
  },
} as HttpErrorResponse;

const MockValidationErrorResponse = {
  error: {
    errors: [
      {
        type: 'ValidationError',
        reason: 'the_reason',
        subject: 'the_subject',
      },
    ],
  },
} as HttpErrorResponse;

const MockUnknownIdentifierErrorResponse = {
  error: {
    errors: [
      {
        type: 'UnknownIdentifierError',
        message: 'item not found',
      },
    ],
  },
} as HttpErrorResponse;

class MockGlobalMessageService {
  add() {}
  remove() {}
}

const MockBadGuestDuplicateEmailResponse = {
  error: {
    errors: [
      {
        message: 'test@sap.com',
        type: 'DuplicateUidError',
      },
    ],
  },
} as HttpErrorResponse;

describe('BadRequestHandler', () => {
  let service: BadRequestHandler;
  let globalMessageService: GlobalMessageService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        BadRequestHandler,
        {
          provide: GlobalMessageService,
          useClass: MockGlobalMessageService,
        },
        ...provideMockFeatureToggles({ logDisabledAccountErrors: false }),
      ],
    });
    service = TestBed.inject(BadRequestHandler);
    globalMessageService = TestBed.inject(GlobalMessageService);

    vi.spyOn(globalMessageService, 'add');
    vi.spyOn(globalMessageService, 'remove');
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should register 400 responseStatus', () => {
    expect(service.responseStatus).toEqual(HttpResponseStatus.BAD_REQUEST);
  });

  it('should not handle response without errors', () => {
    service.handleError(MockRequest, MockRandomResponse);
    expect(globalMessageService.add).not.toHaveBeenCalled();
  });

  it('should not handle response with Jalo errors', () => {
    service.handleError(MockRequest, MockJaloErrorResponse);
    expect(globalMessageService.add).not.toHaveBeenCalled();
  });

  it('should not show error with error type JaloObjectNoLongerValidError', () => {
    service.handleError(MockRequest, MockRandomResponse);
    expect(globalMessageService.add).not.toHaveBeenCalled();
  });

  it('should handle bad password message', () => {
    vi.spyOn(service, 'getErrorTranslationKey');
    service.handleError(MockBadPasswordRequest, MockBadPasswordResponse);
    expect(service.getErrorTranslationKey).toHaveBeenCalledWith(
      MockBadPasswordResponse.error.error_description
    );
    expect(globalMessageService.add).toHaveBeenCalled();
    expect(globalMessageService.add).toHaveBeenCalledWith(
      {
        key: 'httpHandlers.badRequest.bad_password',
        params: { errorMessage: 'Bad password' },
      },
      GlobalMessageType.MSG_TYPE_ERROR
    );
    expect(globalMessageService.remove).toHaveBeenCalled();
  });

  it('should handle expired password message', () => {
    vi.spyOn(service, 'getErrorTranslationKey');
    service.handleError(MockBadPasswordRequest, MockExpiredPasswordResponse);
    expect(service.getErrorTranslationKey).toHaveBeenCalledWith(
      MockExpiredPasswordResponse.error.error_description
    );
    expect(globalMessageService.add).toHaveBeenCalled();
    expect(globalMessageService.add).toHaveBeenCalledWith(
      {
        key: 'httpHandlers.badRequest.password_expired',
        params: { errorMessage: 'Password expired for the user: John Doe' },
      },
      GlobalMessageType.MSG_TYPE_ERROR
    );
    expect(globalMessageService.remove).toHaveBeenCalled();
  });

  it('should handle disabled user message', () => {
    vi.spyOn(service, 'getErrorTranslationKey');
    service.handleError(MockBadPasswordRequest, MockDisabledUserResponse);
    expect(service.getErrorTranslationKey).toHaveBeenCalledWith(
      MockDisabledUserResponse.error.error_description
    );
    expect(globalMessageService.add).toHaveBeenCalled();
    expect(globalMessageService.remove).toHaveBeenCalled();
  });

  it('should handle non matching password response', () => {
    service.handleError(MockRequest, MockBadLoginResponse);
    expect(globalMessageService.add).toHaveBeenCalledWith(
      { key: 'httpHandlers.badRequestOldPasswordIncorrect' },
      GlobalMessageType.MSG_TYPE_ERROR
    );
  });

  it('should handle non matching password response for email update', () => {
    service.handleError(MockRequestEmailChange, MockBadLoginResponse);
    expect(globalMessageService.add).toHaveBeenCalledWith(
      { key: 'httpHandlers.validationErrors.invalid.password' },
      GlobalMessageType.MSG_TYPE_ERROR
    );
  });

  it('should handle validation error', () => {
    service.handleError(MockRequest, MockValidationErrorResponse);
    expect(globalMessageService.add).toHaveBeenCalledWith(
      {
        key: `httpHandlers.validationErrors.the_reason.the_subject`,
      },
      GlobalMessageType.MSG_TYPE_ERROR
    );
  });

  it('should handle duplication of a registered email for guest checkout', () => {
    service.handleError(MockRequest, MockBadGuestDuplicateEmailResponse);
    expect(globalMessageService.add).toHaveBeenCalledWith(
      {
        key: 'httpHandlers.badRequestGuestDuplicateEmail',
        params: {
          errorMessage:
            MockBadGuestDuplicateEmailResponse.error.errors[0].message,
        },
      },
      GlobalMessageType.MSG_TYPE_ERROR
    );
  });

  it('should handle unknown identifier error', () => {
    service.handleError(MockRequest, MockUnknownIdentifierErrorResponse);
    expect(globalMessageService.add).toHaveBeenCalledWith(
      'item not found',
      GlobalMessageType.MSG_TYPE_ERROR
    );
  });

  it('should convert error description to translation key', () => {
    const error_description = 'This is test error';
    expect(service.getErrorTranslationKey(error_description)).toBe(
      'httpHandlers.badRequest.this_is_test_error'
    );
  });

  describe('logDisabledAccountErrors feature toggle', () => {
    let toggleController: MockFeatureTogglesController;

    beforeEach(() => {
      toggleController = TestBed.inject(MockFeatureTogglesController);
    });

    describe('when logDisabledAccountErrors is disabled (default)', () => {
      beforeEach(() => {
        toggleController.set('logDisabledAccountErrors', false);
      });

      it('should not log to console when disabled user error occurs', () => {
        vi.spyOn(console, 'warn');
        service.handleError(MockBadPasswordRequest, MockDisabledUserResponse);
        // eslint-disable-next-line no-console
        expect(console.warn).not.toHaveBeenCalled();
      });

      it('should still dispatch translation key to GlobalMessageService', () => {
        service.handleError(MockBadPasswordRequest, MockDisabledUserResponse);
        expect(globalMessageService.add).toHaveBeenCalledWith(
          expect.objectContaining({
            key: 'httpHandlers.badRequest.user_is_disabled',
          }),
          GlobalMessageType.MSG_TYPE_ERROR
        );
      });
    });

    describe('when logDisabledAccountErrors is enabled', () => {
      beforeEach(() => {
        toggleController.set('logDisabledAccountErrors', true);
      });

      it('should log raw error details to console when disabled user error occurs', () => {
        vi.spyOn(console, 'warn');
        service.handleError(MockBadPasswordRequest, MockDisabledUserResponse);
        // eslint-disable-next-line no-console
        expect(console.warn).toHaveBeenCalledWith(
          expect.stringContaining('[Spartacus]'),
          expect.anything(),
          MockDisabledUserResponse.error.error,
          expect.anything(),
          MockDisabledUserResponse.error.error_description
        );
      });

      it('should still dispatch translation key to GlobalMessageService', () => {
        service.handleError(MockBadPasswordRequest, MockDisabledUserResponse);
        expect(globalMessageService.add).toHaveBeenCalledWith(
          expect.objectContaining({
            key: 'httpHandlers.badRequest.user_is_disabled',
          }),
          GlobalMessageType.MSG_TYPE_ERROR
        );
      });
    });
  });
});
