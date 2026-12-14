import { JSDOM } from 'jsdom';
import { it, expect } from './test.ts';
import { hideLinks, populateLinks } from './nav.ts';

const createNavigation = (): HTMLElement => {
  const { document } = new JSDOM('<body></body>').window;
  const navigation = document.createElement('nav');
  navigation.innerHTML = populateLinks([
    {
      title: 'Add sales appraisal',
      productKey: 'mtk',
      featureKey: 'addSalesAppraisal',
      destinations: { linkedEnabled: '/appraisals/new', linkedDisabled: '/upgrade', unlinked: '/upgrade' },
      visibility: {
        hideWhenAny: [
          { productKey: 'crm', featureKey: 'productAccess' },
          { productKey: 'mtk', featureKey: 'hasExternalCRMIntegration' },
        ],
      },
    },
  ]);
  return navigation;
};

for (const crmEnabled of [false, true]) {
  for (const reapitEnabled of [false, true]) {
    it(`sets appraisal visibility for CRM=${crmEnabled}, Reapit=${reapitEnabled}`, () => {
      const navigation = createNavigation();
      hideLinks(navigation, {
        attributes: {
          features: {
            crm: crmEnabled ? ['productAccess'] : [],
            mtk: reapitEnabled ? ['hasExternalCRMIntegration'] : [],
          },
        },
      });
      expect(navigation.querySelector('a').style.display === (crmEnabled || reapitEnabled ? 'none' : ''));
    });
  }
}

it('restores hidden links when the next access context has no matching features', () => {
  const navigation = createNavigation();
  const link = navigation.querySelector('a');
  hideLinks(navigation, { attributes: { features: { crm: ['productAccess'] } } });
  expect(link.style.display === 'none');

  hideLinks(navigation, { attributes: { features: { crm: ['tasks'], mtk: ['addSalesAppraisal'] } } });
  expect(link.style.display === '');

  hideLinks(navigation, { attributes: { features: {} } });
  expect(link.style.display === '');
});
