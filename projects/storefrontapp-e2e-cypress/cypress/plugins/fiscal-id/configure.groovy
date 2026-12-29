/*
 * SPDX-FileCopyrightText: 2026 SAP Spartacus team <spartacus-team@sap.com>
 *
 * SPDX-License-Identifier: Apache-2.0
 */
/* Test-only backend setup. The original configuration is restored after the suite. */
import de.hybris.platform.core.Registry
import de.hybris.platform.core.PK
import de.hybris.platform.util.Config
import de.hybris.platform.commerceservices.enums.SAPFiscalIdMode
import de.hybris.platform.commerceservices.model.SAPFiscalIdRegexRuleModel
import de.hybris.platform.commercefacades.fiscalid.validation.FiscalIdValidator
import de.hybris.platform.commercefacades.fiscalid.validation.FiscalIdValidationException
import groovy.json.JsonSlurper
import groovy.json.JsonOutput

// CYPRESS_ARGUMENTS
final String stateBean = 'cypressFiscalIdE2EState'
final String toggle = 'toggle.fiscalId.enhancedValidation.enabled'
def ctx = Registry.applicationContext
def models = ctx.getBean('modelService')
def sites = ctx.getBean('baseSiteService')
def factory = ctx.autowireCapableBeanFactory

if (args.action == 'snapshot') {
    assert !ctx.containsBean(stateBean): 'Fiscal ID E2E setup is already active; restore it before running another suite.'
    def facade = ctx.getBean('sapFiscalIdFacade')
    def cls = facade.class
    def field = null
    while (cls != null && field == null) {
        try { field = cls.getDeclaredField('fiscalIdValidators') } catch (NoSuchFieldException ignored) { cls = cls.superclass }
    }
    assert field != null: 'Cannot snapshot the Fiscal ID validators.'
    field.accessible = true
    def state = [stores: [:], rules: [], facade: facade, validators: new ArrayList(field.get(facade) ?: []), toggle: Config.getParameter(toggle)]
    args.sites.each { siteId ->
        def stores = sites.getBaseSiteForUID(siteId).stores
        assert stores.size() == 1: 'Fiscal ID tests require exactly one BaseStore per test BaseSite.'
        def store = stores.first()
        state.stores[siteId] = [pk: store.pk.toString(), mode: store.sapFiscalIdMode, rules: store.sapFiscalIdRegexRules.collect { it.pk.toString() }]
    }
    factory.registerSingleton(stateBean, state)
    return JsonOutput.toJson([saved: true])
}

if (!ctx.containsBean(stateBean)) {
    assert args.action == 'restore': 'Snapshot the backend configuration before changing it.'
    return JsonOutput.toJson([restored: false])
}
def state = ctx.getBean(stateBean)
if (args.action == 'restore') {
    state.stores.each { siteId, previous ->
        def store = models.get(PK.parse(previous.pk))
        store.sapFiscalIdMode = previous.mode
        store.sapFiscalIdRegexRules = previous.rules.collect { models.get(PK.parse(it)) }
        models.save(store)
    }
    state.facade.setFiscalIdValidators(state.validators)
    if (state.toggle == null) { ctx.getBean('configurationService').configuration.clearProperty(toggle) }
    else { Config.setParameter(toggle, state.toggle) }
    state.rules.each { pk -> models.remove(models.get(PK.parse(pk))) }
    factory.destroySingleton(stateBean)
    return JsonOutput.toJson([restored: true])
}

assert args.action == 'configure'
assert state.stores.containsKey(args.site): 'The BaseSite was not included in the snapshot.'
def store = models.get(PK.parse(state.stores[args.site].pk))
store.sapFiscalIdMode = SAPFiscalIdMode.valueOf(args.mode)
if (args.rules) {
    def rule = models.create(SAPFiscalIdRegexRuleModel)
    rule.id = 'cypress-fiscal-' + UUID.randomUUID().toString()
    rule.sapCountry = ctx.getBean('commonI18NService').getCountry('PT')
    rule.sapType = 'PT-NIF'
    rule.sapRegex = args.regex
    models.save(rule)
    state.rules.add(rule.pk.toString())
    store.sapFiscalIdRegexRules = [rule]
} else { store.sapFiscalIdRegexRules = [] }
models.save(store)
Config.setParameter(toggle, 'true')
// Exercise the real backend SPI with a deterministic test rule; do not mock the binding endpoint.
def rejection = args.customRejectedValue
def testValidator = [validate: { context ->
    if (context.fiscalIdData.sapValue == rejection) {
        throw new FiscalIdValidationException('fiscal.id.custom.validation.failed', 'Fiscal ID validation failed')
    }
}] as FiscalIdValidator
state.facade.setFiscalIdValidators(state.validators + [testValidator])
return JsonOutput.toJson([site: args.site, store: store.uid, mode: store.sapFiscalIdMode.code, rules: store.sapFiscalIdRegexRules.size()])
