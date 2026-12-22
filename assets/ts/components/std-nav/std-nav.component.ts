import { bindNavigationVariables } from '../../modules/navigation-variables';
import {
  populateNav,
  loadNavData,
  getNavigationEnvironment,
  setEnabledLinks,
  hideLinks,
  loadAuthenticatedUserData,
  loadAuthenticatedDashboardData,
  NavigationTokenProvider,
  setInsightsLinks,
  insightsEvents,
  populateInsightsMenu,
  getEnvUrl,
  resetNavigationAccessState
} from '../../modules/nav';
import {
  loadNotifications
} from '../../modules/content';


class iamSTDNav extends HTMLElement {
  private tokenProvider?: NavigationTokenProvider;
  private request?: AbortController;
  private generation = 0;
  private connectionGeneration = 0;
  private navigationReady?: Promise<void>;
  private navigationParent?: HTMLElement;
  private restoreVariables: Array<() => void> = [];
  private generatedNavigation: Element[] = [];
  private insightsButton?: Element;
  private insightsMenu?: Element;
  private insightsEventsBound = false;

  constructor() {
    super();

    this.oSVG = `<defs xmlns="http://www.w3.org/2000/svg">
        <clipPath id="clippath">
          <path d="M44.36,16.04C21.42,16.04,2.81,34.65,2.81,57.59s18.6,41.55,41.55,41.55,41.55-18.6,41.55-41.55-18.6-41.55-41.55-41.55ZM60.28,73.51c-8.79,8.79-23.04,8.79-31.83,0-8.79-8.79-8.79-23.04,0-31.83,8.79-8.79,23.04-8.79,31.83,0,8.79,8.79,8.79,23.04,0,31.83Z"/>
        </clipPath>
      </defs>

      <g style="clip-path: url(#clippath); display: block">
        <foreignObject class="logoBack" x="0" y="0" width="88" height="130">
          <div class="one-gradient" xmlns="http://www.w3.org/1999/xhtml"></div>
        </foreignObject>
      </g>`;
    this.oneSVG = `${this.oSVG}
      <path xmlns="http://www.w3.org/2000/svg" d="M141.74,61.39v33.3c0,1.82-1.03,2.85-2.85,2.85h-11.4c-1.82,0-2.85-1.03-2.85-2.85v-31.82c0-5.7-3.31-8.21-7.64-8.21-5.13,0-8.32,2.85-8.32,9.58v30.45c0,1.82-1.03,2.85-2.85,2.85h-11.4c-1.82,0-2.85-1.03-2.85-2.85v-51.32c0-1.82,1.03-2.85,2.85-2.85h11.4c1.82,0,2.85,1.03,2.85,2.85v2.39c2.62-3.88,7.53-6.84,14.83-6.84,10.61,0,18.25,8.21,18.25,22.47Z"/>
      <path xmlns="http://www.w3.org/2000/svg" d="M204.65,69.03c0,1.48-.11,2.85-.23,4.22-.23,1.82-1.37,2.62-3.08,2.62h-38.09c2.05,6.73,7.41,9.47,13.34,9.47,3.19,0,6.39-1.14,8.44-2.85,1.14-.91,2.05-1.48,3.54-1.48l10.95-.11c2.05,0,3.19,1.37,2.28,3.19-4.45,9.92-13.8,15.05-25.43,15.05-18.93,0-31.02-13.11-31.02-30.11s12.54-30.11,30.56-30.11c16.65,0,28.74,12.89,28.74,30.11ZM175.8,54.09c-6.39,0-10.83,2.97-12.66,8.78h24.52c-1.82-6.61-6.84-8.78-11.86-8.78Z"/>`;
    this.oneInsightsSVG = `${this.oSVG}${this.oneSVG}
      <path d="M242.43,17.3h12.68c1.84,0,2.88,1.04,2.88,2.88v74.94c0,1.84-1.04,2.88-2.88,2.88h-12.68c-1.84,0-2.88-1.04-2.88-2.88V20.18c0-1.84,1.04-2.88,2.88-2.88Z"/>
      <path d="M317.95,61.46v33.67c0,1.84-1.04,2.88-2.88,2.88h-11.53c-1.84,0-2.88-1.04-2.88-2.88v-32.17c0-5.76-3.34-8.3-7.72-8.3-5.19,0-8.42,2.88-8.42,9.68v30.78c0,1.84-1.04,2.88-2.88,2.88h-11.53c-1.84,0-2.88-1.04-2.88-2.88v-51.88c0-1.84,1.04-2.88,2.88-2.88h11.53c1.84,0,2.88,1.04,2.88,2.88v2.42c2.65-3.92,7.61-6.92,14.99-6.92,10.72,0,18.45,8.3,18.45,22.71Z"/>
      <path d="M370.76,80.71c0,13.26-11.3,18.91-23.98,18.91-11.76,0-22.37-5.3-23.75-17.53-.23-1.96.92-3,2.77-3h11.3c1.73,0,2.31.92,3.11,2.42.92,1.96,3.11,3.11,6.57,3.11,4.84,0,6.69-1.61,6.69-3.92,0-8.3-30.09-.69-30.09-23.06,0-13.03,11.3-18.91,23.41-18.91,10.72,0,21.21,5.3,22.6,17.53.23,1.96-.92,3-2.77,3h-11.3c-1.73,0-2.31-.92-3.11-2.54-.81-1.84-2.77-3-5.42-3-4.27,0-6.11,1.61-6.11,3.92,0,8.53,30.09.58,30.09,23.06Z"/>
      <path d="M377.1,30.56v-10.38c0-1.84,1.04-2.88,2.88-2.88h11.53c1.84,0,2.88,1.04,2.88,2.88v10.38c0,1.84-1.04,2.88-2.88,2.88h-11.53c-1.84,0-2.88-1.04-2.88-2.88ZM377.1,95.12v-51.88c0-1.84,1.04-2.88,2.88-2.88h11.53c1.84,0,2.88,1.04,2.88,2.88v51.88c0,1.84-1.04,2.88-2.88,2.88h-11.53c-1.84,0-2.88-1.04-2.88-2.88Z"/>
      <path d="M462.19,43.24v51.88c0,19.37-15.57,27.56-29.63,27.56s-27.33-6.69-29.05-20.52c-.12-1.96,1.04-3,2.88-3h11.64c1.73,0,2.54.92,3.11,2.54,1.27,3.46,5.07,5.76,11.41,5.76,7.72,0,12.8-4.15,12.8-12.34v-5.19c-3.8,4.5-9.57,7.38-17.64,7.38-15.1,0-27.56-13.26-27.56-29.29s12.45-29.29,27.56-29.29c8.07,0,13.84,2.88,17.64,7.38v-2.88c0-1.84,1.04-2.88,2.88-2.88h11.07c1.84,0,2.88,1.04,2.88,2.88ZM445.36,68.03c0-7.96-5.76-13.37-13.95-13.37s-13.95,5.42-13.95,13.37,5.76,13.37,13.95,13.37,13.95-5.42,13.95-13.37Z"/>
      <path d="M521.56,61.46v33.67c0,1.84-1.04,2.88-2.88,2.88h-11.53c-1.84,0-2.88-1.04-2.88-2.88v-32.17c0-5.76-3.34-8.3-7.72-8.3-5.19,0-8.42,2.88-8.42,9.68v30.78c0,1.84-1.04,2.88-2.88,2.88h-11.52c-1.84,0-2.88-1.04-2.88-2.88V20.18c0-1.84,1.04-2.88,2.88-2.88h11.52c1.84,0,2.88,1.04,2.88,2.88v25.48c2.65-3.92,7.61-6.92,14.99-6.92,10.72,0,18.45,8.3,18.45,22.71Z"/>
      <path d="M559.84,43.24v10.84c0,1.84-1.04,2.88-2.88,2.88h-6.34v38.16c0,1.84-1.04,2.88-2.88,2.88h-11.53c-1.84,0-2.88-1.04-2.88-2.88v-38.16h-6.34c-1.84,0-2.88-1.04-2.88-2.88v-10.84c0-1.84,1.04-2.88,2.88-2.88h6.34v-15.57c0-1.84,1.04-2.88,2.88-2.88h11.53c1.84,0,2.88,1.04,2.88,2.88v15.57h6.34c1.84,0,2.88,1.04,2.88,2.88Z"/>
      <path d="M608.96,80.71c0,13.26-11.3,18.91-23.98,18.91-11.76,0-22.37-5.3-23.75-17.53-.23-1.96.92-3,2.77-3h11.3c1.73,0,2.31.92,3.11,2.42.92,1.96,3.11,3.11,6.57,3.11,4.84,0,6.69-1.61,6.69-3.92,0-8.3-30.09-.69-30.09-23.06,0-13.03,11.3-18.91,23.41-18.91,10.72,0,21.21,5.3,22.6,17.53.23,1.96-.92,3-2.77,3h-11.3c-1.73,0-2.31-.92-3.11-2.54-.81-1.84-2.77-3-5.42-3-4.27,0-6.11,1.61-6.11,3.92,0,8.53,30.09.58,30.09,23.06Z"/>`;
    this.insightsMenuHTML = /* HTML */`<div class="nav--menu" id="insights-menu" part="insights--menu">
      <button id="insights-close" class="btn btn-secondary btn-compact btn-sm fa-xmark" >Close</button>
      <div class="text-center">
        <div class="brand brand--insights p-1">
          <svg viewBox="0 0 610 130" preserveAspectRatio="xMinYMid meet">
            <title>iamproperty insights</title>
            ${this.oneInsightsSVG}
          </svg>
        </div>
      </div>
      <p class="strapline pb-3">
        Turn everyday data into smarter decisions. Win more instructions, retain customers, improve performance and grow
        your business.
      </p>
    </div>`;
  }

  get getAccessToken(): NavigationTokenProvider | undefined {
    return this.tokenProvider;
  }
  set getAccessToken(provider: NavigationTokenProvider | undefined) {
    this.tokenProvider = provider;
    if (this.isConnected && this.navigationReady) void this.refresh();
  }

  // Call on sign-out/account switch, even when the provider function itself is unchanged.
  async refresh(): Promise<void> {
    this.cancelPendingRequests();
    const generation = this.generation;
    const current = (): boolean => this.isConnected && generation === this.generation;
    if (!current()) return;

    const nav = this.closest('iam-nav');
    if (!nav) return;
    const isSecondary = this.hasAttribute('slot') && this.getAttribute('slot') === 'secondary';
    const mode = this.getAttribute('data-mode');
    if (!this.navigationReady && !this.hasAttribute('data-non-sso')) this.loadNavigation(nav, isSecondary, mode);
    if (isSecondary) this.resetInsightsMenu(nav);
    resetNavigationAccessState(nav, this.generatedNavigation, isSecondary);

    // #region If the component is in mock mode, skip the token provider check and user data loading. We then need to load a mock of the navigation data.
    if (this.getAttribute('data-mode') === 'mock') {

      try {
        await this.navigationReady;
        if (!current()) return;

        if (isSecondary) {

          const insightsData = await fetch('/dashboards.json', {
            method: 'GET',
            headers: {
              Accept: 'application/json',
            },
          });

          const insightsJson = await insightsData.json();

          if (insightsJson.dashboards){

            let insightsMenu = nav.shadowRoot.querySelector('#insights-menu');
            if (!insightsMenu) {
              nav.shadowRoot.querySelector('.container')?.insertAdjacentHTML('beforeend', this.insightsMenuHTML);
              insightsMenu = nav.shadowRoot.querySelector('#insights-menu');
              this.insightsEventsBound = false;
            }
            this.insightsMenu = insightsMenu;
            populateInsightsMenu(insightsMenu, insightsJson.dashboards);
            if (!this.insightsEventsBound) {
              insightsEvents(nav);
              this.insightsEventsBound = true;
            }
          }
        }


        const response = await fetch('/access-context.json', {
          method: 'GET',
          headers: {
            Accept: 'application/json',
          },
        });
        if (!current()) return;

        const json = await response.json();
        if (!current()) return;
        const data = json.data ? json.data : json;

        const mockedUserData = data;

        setEnabledLinks(nav, mockedUserData);
        hideLinks(nav, mockedUserData);
        setInsightsLinks(nav, mode, mockedUserData);

        this.restoreVariables.push(bindNavigationVariables(mockedUserData.attributes));

      } catch (error) {
        if (error?.name === 'AbortError') {
          return true;
        }
        console.log(error);
        return 'There has been a problem. Please try again in a few moments.';
      }

      return;
    }
    // #endregion

    // #region Code to maintain the lifecyle
    this.hidden = true; // Keep a lifecycle anchor; links remain direct children of iam-nav.
    this.setAttribute('data-access-context-status', 'loading');
    this.request = new AbortController();
    // #endregion

    const signal = this.request.signal;
    const navigationReady = this.navigationReady;
    // Resolve one token per refresh so both requests use the same account.
    const token = Promise.resolve().then(() => {
      if (typeof this.tokenProvider !== 'function') throw new Error('Navigation token provider unavailable');
      return this.tokenProvider();
    });
    const getAccessToken = (): Promise<string | null> => token;
    let accessData: Awaited<ReturnType<typeof loadAuthenticatedUserData>>;

    // Access must not wait for dashboards: they can be significantly slower.
    const accessRequest = (async (): Promise<void> => {
      try {
        const [userData] = await Promise.all([
          loadAuthenticatedUserData(mode, this.getAttribute('data-product'), getAccessToken, signal),
          navigationReady,
        ]);
        if (!current()) return;

        accessData = userData;
        setEnabledLinks(nav, userData);
        hideLinks(nav, userData);
        setInsightsLinks(nav, mode, userData);
        this.restoreVariables.push(bindNavigationVariables(userData.attributes));
        this.setAttribute('data-access-context-status', 'loaded');
      } catch {
        if (current()) {
          this.setAttribute('data-access-context-status', 'error');
          this.dispatchEvent(new CustomEvent('navigation-access-error', { bubbles: true }));
        }
      }
    })();

    const dashboardRequest = isSecondary ? (async (): Promise<void> => {
      try {
        const [insightsData] = await Promise.all([
          loadAuthenticatedDashboardData(mode, this.getAttribute('data-product'), getAccessToken, signal),
          navigationReady,
        ]);
        if (!current() || !insightsData.dashboards) return;

        let insightsMenu = nav.shadowRoot.querySelector('#insights-menu');
        if (!insightsMenu) {
          nav.shadowRoot.querySelector('.container')?.insertAdjacentHTML('beforeend', this.insightsMenuHTML);
          insightsMenu = nav.shadowRoot.querySelector('#insights-menu');
          this.insightsEventsBound = false;
        }
        this.insightsMenu = insightsMenu;
        insightsMenu.querySelectorAll('.group-title, [data-required-products]').forEach((element) => element.remove());
        populateInsightsMenu(insightsMenu, insightsData.dashboards);
        // Access may have arrived before the dashboard links existed.
        setInsightsLinks(nav, mode, accessData ?? { attributes: { features: {} } });
        if (!this.insightsEventsBound) {
          insightsEvents(nav);
          this.insightsEventsBound = true;
        }
      } catch {
        if (current()) {
          // Dashboard failures must not relock successfully resolved product links.
          this.dispatchEvent(new CustomEvent('navigation-access-error', { bubbles: true }));
        }
      }
    })() : Promise.resolve();

    await Promise.all([accessRequest, dashboardRequest]);
  }

  async connectedCallback(): Promise<void> {

    const nav = this.closest('iam-nav');
    if (!nav) return;

    this.navigationParent = nav;
    const isSecondary = this.hasAttribute('slot') && this.getAttribute('slot') === 'secondary';
    const mode = this.getAttribute('data-mode');


    // #region notifications
    loadNotifications(nav,'global',mode);

    if(this.hasAttribute('data-product'))
      loadNotifications(nav,this.getAttribute('data-product'),mode);

    // #endregion

    // #region Add in the non-sso standard links then stop further processing for non-sso mode
    if (this.hasAttribute('data-non-sso')) {

      if(!isSecondary) return;

      const template = document.createElement('template');
      template.innerHTML = `<a href="${getEnvUrl(mode, 'iap')}" slot="secondary">iamproperty</a>
                            <a href="${getEnvUrl(mode, 'crm')}/MyDay" slot="secondary">CRM</a>
                            <a href="${getEnvUrl(mode, 'iap')}/ic/dashboard" slot="secondary" data-product-link="movebutler">movebutler</a>
                            <a href="${getEnvUrl(mode, 'iap')}/auction" slot="secondary" data-product-link="auction">iamsold</a>`;

      this.generatedNavigation = Array.from(template.content.children);
      this.before(template.content);
    
      /*Because my.iamproperty.com is the URL for 3 of the links we need to be more 
      specific about how we show the link as selected for movebutler and iamsold */

      let isMbLink = window.location.pathname.indexOf('/ic') > -1;
      let isAuctionLink = window.location.pathname.indexOf('/ias') > -1 || window.location.pathname.indexOf('/auction') > -1;

      if(isMbLink) {
        nav.querySelector(`[data-product-link="movebutler"]`)?.classList.add('selected');
      } else if (isAuctionLink){
        nav.querySelector(`[data-product-link="auction"]`)?.classList.add('selected');
      } else {
        nav.querySelector(`a[href*='${window.location.hostname}'][slot="secondary"]`)?.classList.add('selected');
      }

      return;
    }
    // #endregion


    // #region Update the logo and home url
    if(!this.hasAttribute('data-preserve-logo')) {
      const brand = nav.querySelector('.brand');
      if (brand) brand.className = 'brand brand--one';

      brand?.setAttribute('title', 'iamproperty One');
      brand?.setAttribute('aria-label', 'iamproperty One');
      brand?.setAttribute('href', `${getNavigationEnvironment(mode).hub}/dashboard`);

      const brandSvg = brand?.querySelector('svg');
      if (brandSvg)
        brandSvg.outerHTML = `<svg viewBox="0 0 205 130" preserveAspectRatio="xMinYMid meet">
          <title>iamproperty One</title>
          ${this.oneSVG}
        </svg>`;
    }
    // #endregion

    // Recover a property assigned before the custom element was registered.
    if (Object.prototype.hasOwnProperty.call(this, 'getAccessToken')) {
      const provider = this.getAccessToken;
      delete this.getAccessToken;
      this.tokenProvider = provider;
    }

    this.loadNavigation(nav, isSecondary, mode);
    await this.refresh();
  }

  private loadNavigation(nav: HTMLElement, isSecondary: boolean, mode: string | null): void {
    // Start schema and authenticated requests together. Only DOM updates wait
    // for the schema and parent upgrade; fetching access does not depend on rendering the links.
    const connectionGeneration = ++this.connectionGeneration;
    const parentReady = nav.shadowRoot ? Promise.resolve() : window.customElements.whenDefined('iam-nav');
    const ready = Promise.all([loadNavData(mode), parentReady]).then(([schema]) => {
      if (!this.isConnected || connectionGeneration !== this.connectionGeneration) return;

      if (!Array.isArray(schema)) throw new Error('Navigation schema unavailable');

      // Remove existing navigation elements that are not the standard navigation or branch selector.
      const selector = isSecondary
        ? ':scope > [slot="secondary"]:not(iam-std-nav):not(iam-branch-selector):not(#insights-button)'
        : ':scope > :not([slot]):not(iam-std-nav)';

      nav.querySelectorAll(selector).forEach(
        (element) => element.remove()
      );

      const template = document.createElement('template');
      template.innerHTML = populateNav(
        isSecondary ? schema : schema.filter((section) => section.attributes.title !== 'Learning and support'),
        isSecondary ? 'secondary' : ''
      );
      this.generatedNavigation = Array.from(template.content.children);
      this.before(template.content);
      // #endregion

      // #region Insights - the menu will be created in the refresh function, also the below link will be disabled and a new event listener will be added for it
      if (isSecondary) {

        nav.insertAdjacentHTML('beforeend',
          /* HTML */ `<a href="${getNavigationEnvironment(mode).hub}/dashboard" target="_blank" slot="secondary" class="btn btn-action" id="insights-button">
            <svg viewBox="0 0 130 130" preserveAspectRatio="xMinYMid meet">
              <title>iam property insights</title>
              ${this.oSVG}
            </svg>
            Insights
          </a>`
        );
        this.insightsButton = nav.querySelector('#insights-button');
      }
      // #endregion

    }).catch((error) => {
      // A later refresh must be able to retry a failed schema request.
      if (this.navigationReady === ready) this.navigationReady = undefined;
      throw error;
    });
    this.navigationReady = ready;
  }

  disconnectedCallback(): void {
    this.connectionGeneration++;
    this.navigationReady = undefined;
    this.cancelPendingRequests();
    const nav = this.closest('iam-nav') ?? this.navigationParent;
    if (nav) {
      const isSecondary = this.hasAttribute('slot') && this.getAttribute('slot') === 'secondary';
      if (isSecondary) this.resetInsightsMenu(nav);
      resetNavigationAccessState(nav, this.generatedNavigation, isSecondary);
    }
    this.navigationParent = undefined;
    this.generatedNavigation.forEach((element) => element.remove());
    this.generatedNavigation = [];
    this.insightsButton?.remove();
    this.insightsButton = undefined;
    this.insightsMenu?.remove();
    this.insightsMenu = undefined;
    this.insightsEventsBound = false;
    this.removeAttribute('data-access-context-status');
  }

  private resetInsightsMenu(nav: HTMLElement): void {
    const menu = nav.shadowRoot?.querySelector('#insights-menu');
    const button = nav.querySelector('#insights-button');
    const wasOpen = menu?.classList.contains('open');
    menu?.classList.remove('open');
    menu?.querySelectorAll('.group-title, [data-required-products]').forEach((element) => element.remove());
    button?.classList.remove('active');
    button?.removeAttribute('aria-expanded');
    if (wasOpen && !nav.shadowRoot?.querySelector('.menu.open, .nav--menu.open') && !nav.querySelector(':scope > details[open]')) {
      nav.classList.remove('open', 'open-secondary');
      nav.shadowRoot?.querySelector('.backdrop')?.classList.remove('show');
    }
  }

  private cancelPendingRequests(): void {
    this.generation++;
    this.request?.abort();
    this.restoreVariables.forEach((restore) => restore());
    this.restoreVariables = [];
  }
}

export default iamSTDNav;
