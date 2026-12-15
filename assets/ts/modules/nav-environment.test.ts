import { it, expect } from './test.ts';
import { getEnvUrl } from './nav.ts';

it('resolves non-SSO destinations for every supported environment alias', () => {
  for (const mode of ['dev', 'test', 'uat', 'pre-prod', 'mock', 'local']) {
    expect(getEnvUrl(mode, 'iap') === 'https://my.eco.iamproperty.group');
    expect(getEnvUrl(mode, 'crm') === 'https://dev.vtopenview.com');
    expect(new URL(getEnvUrl(mode, 'mtk')).protocol === 'https:');
  }
  for (const mode of [undefined, null, '', 'production', 'unknown']) {
    expect(getEnvUrl(mode, 'iap') === 'https://my.iamproperty.com');
    expect(getEnvUrl(mode, 'crm') === 'https://crm.iamproperty.com');
    expect(new URL(getEnvUrl(mode, 'mtk')).protocol === 'https:');
  }
});
