import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import {
  provideConfigFactory,
  provideDefaultConfigFactory,
} from '@spartacus/core';
import { NodesResponse, SceneAdapter } from '@spartacus/epd-visualization/core';
import { getEpdVisualizationDefaultConfig } from '@spartacus/epd-visualization/root';
import { getTestConfig } from '../../../root/testing/epd-visualization-test-config';
import { StorageV1Adapter } from './storage-v1.adapter';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';

let sceneAdapter: SceneAdapter;
let httpMock: HttpTestingController;

const fakeResponse: NodesResponse = {};

describe('StorageV1Adapter', () => {
  describe('getNodes', () => {
    beforeEach(() => {
      TestBed.configureTestingModule({
        providers: [
          provideConfigFactory(getTestConfig),
          provideDefaultConfigFactory(getEpdVisualizationDefaultConfig),
          {
            provide: SceneAdapter,
            useClass: StorageV1Adapter,
          },
          provideHttpClient(withInterceptorsFromDi()),
          provideHttpClientTesting(),
        ],
      });

      httpMock = TestBed.inject(HttpTestingController);
      sceneAdapter = TestBed.inject(SceneAdapter);

      vi.spyOn(sceneAdapter, 'getNodes');
    });

    afterEach(() => {
      httpMock.verify();
    });

    it('should allow request with no query params', async () => {
      const emission = firstValueFrom(sceneAdapter.getNodes('123'));

      const mockReq = httpMock.expectOne(
        (req) =>
          req.method === 'GET' &&
          req.url ===
            'https://fake.visualization.application.domain.sap/vis/public/storage/v1/scenes/123/nodes'
      );

      expect(mockReq.cancelled).toBeFalsy();
      expect(mockReq.request.responseType).toEqual('json');
      mockReq.flush(fakeResponse);

      const result = await emission;

      expect(result).toEqual(fakeResponse);
    });

    it('should construct multiple id query params', async () => {
      const emission = firstValueFrom(sceneAdapter.getNodes('123', ['4', '5']));

      const mockReq = httpMock.expectOne(
        (req) =>
          req.method === 'GET' &&
          req.url ===
            'https://fake.visualization.application.domain.sap/vis/public/storage/v1/scenes/123/nodes?id=4&id=5'
      );

      expect(mockReq.cancelled).toBeFalsy();
      expect(mockReq.request.responseType).toEqual('json');
      mockReq.flush(fakeResponse);

      const result = await emission;

      expect(result).toEqual(fakeResponse);
    });

    it('should construct $expand query param', async () => {
      const emission = firstValueFrom(
        sceneAdapter.getNodes('123', undefined, ['usageIds', 'mesh'])
      );

      const mockReq = httpMock.expectOne(
        (req) =>
          req.method === 'GET' &&
          req.url ===
            'https://fake.visualization.application.domain.sap/vis/public/storage/v1/scenes/123/nodes?$expand=usageIds,mesh'
      );

      expect(mockReq.cancelled).toBeFalsy();
      expect(mockReq.request.responseType).toEqual('json');
      mockReq.flush(fakeResponse);

      const result = await emission;

      expect(result).toEqual(fakeResponse);
    });

    it('should construct $filter query param', async () => {
      const emission = firstValueFrom(
        sceneAdapter.getNodes('123', undefined, undefined, [
          'metadata[sourceNameValue].categoryNameValue.keyNameValue',
          'name.nameValue',
        ])
      );

      const mockReq = httpMock.expectOne(
        (req) =>
          req.method === 'GET' &&
          req.url ===
            'https://fake.visualization.application.domain.sap/vis/public/storage/v1/scenes/123/nodes?$filter=metadata[sourceNameValue].categoryNameValue.keyNameValue,name.nameValue'
      );

      expect(mockReq.cancelled).toBeFalsy();
      expect(mockReq.request.responseType).toEqual('json');
      mockReq.flush(fakeResponse);

      const result = await emission;

      expect(result).toEqual(fakeResponse);
    });

    it('should construct content type query param', async () => {
      const emission = firstValueFrom(
        sceneAdapter.getNodes('123', undefined, undefined, undefined, 'Hotspot')
      );

      const mockReq = httpMock.expectOne(
        (req) =>
          req.method === 'GET' &&
          req.url ===
            'https://fake.visualization.application.domain.sap/vis/public/storage/v1/scenes/123/nodes?contentType=Hotspot'
      );

      expect(mockReq.cancelled).toBeFalsy();
      expect(mockReq.request.responseType).toEqual('json');
      mockReq.flush(fakeResponse);

      const result = await emission;

      expect(result).toEqual(fakeResponse);
    });
  });
});
