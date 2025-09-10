/**
 * @license
 * Copyright (c) 2014, 2025, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
define([
  'knockout',
  'ojs/ojcontext',
  'ojs/ojmodule-element-utils',
  'ojs/ojknockouttemplateutils',
  'ojs/ojcorerouter',
  'ojs/ojmodulerouter-adapter',
  'ojs/ojknockoutrouteradapter',
  'ojs/ojurlparamadapter',
  'ojs/ojresponsiveutils',
  'ojs/ojresponsiveknockoututils',
  'ojs/ojarraydataprovider',
  'ojs/ojdrawerpopup',
  'ojs/ojmodule-element',
  'ojs/ojknockout'
], function (
  ko,
  Context,
  moduleUtils,
  KnockoutTemplateUtils,
  CoreRouter,
  ModuleRouterAdapter,
  KnockoutRouterAdapter,
  UrlParamAdapter,
  ResponsiveUtils,
  ResponsiveKnockoutUtils,
  ArrayDataProvider
) {
  function ControllerViewModel() {
    const self = this;

    // Template Utils
    this.KnockoutTemplateUtils = KnockoutTemplateUtils;

    // Announcements (for accessibility)
    this.manner = ko.observable('polite');
    this.message = ko.observable();
    document.getElementById('globalBody').addEventListener('announce', (event) => {
      this.message(event.detail.message);
      this.manner(event.detail.manner);
    }, false);

    // Responsive
    const smQuery = ResponsiveUtils.getFrameworkQuery(ResponsiveUtils.FRAMEWORK_QUERY_KEY.SM_ONLY);
    this.smScreen = ResponsiveKnockoutUtils.createMediaQueryObservable(smQuery);
    const mdQuery = ResponsiveUtils.getFrameworkQuery(ResponsiveUtils.FRAMEWORK_QUERY_KEY.MD_UP);
    this.mdScreen = ResponsiveKnockoutUtils.createMediaQueryObservable(mdQuery);

    // Navigation Sets
    const navPublic = [
      { path: 'login', detail: { label: 'Login', iconClass: 'oj-ux-ico-login' } },
      { path: 'about', detail: { label: 'About', iconClass: 'oj-ux-ico-information-s' } }
    ];

    const navUser = [
      { path: 'about', detail: { label: 'About', iconClass: 'oj-ux-ico-information-s' } },
      { path: 'dashboard', detail: { label: 'Dashboard', iconClass: 'oj-ux-ico-bar-chart' } },
      { path: 'portfolio', detail: { label: 'Portfolio', iconClass: 'oj-ux-ico-bar-chart' } }
    ];

    const navAdmin = [
      { path: 'about', detail: { label: 'About', iconClass: 'oj-ux-ico-information-s' } },
      { path: 'stocks', detail: { label: 'Stocks', iconClass: 'oj-ux-ico-bar-chart' } },
      { path: 'customers', detail: { label: 'Customers', iconClass: 'oj-ux-ico-contact-group' } },
      { path: 'transactions', detail: { label: 'Transactions', iconClass: 'oj-ux-ico-bar-chart' } }
    ];

    // Full route config (includes all pages for router to recognize)
    const navRoutes = [
      { path: '', redirect: 'login' },
      { path: 'login', detail: { label: 'Login', iconClass: 'oj-ux-ico-login' } },
      { path: 'about', detail: { label: 'About', iconClass: 'oj-ux-ico-information-s' } },
      { path: 'dashboard', detail: { label: 'Dashboard', iconClass: 'oj-ux-ico-bar-chart' } },
      { path: 'portfolio', detail: { label: 'Portfolio', iconClass: 'oj-ux-ico-bar-chart' } },
      { path: 'stocks', detail: { label: 'Stocks', iconClass: 'oj-ux-ico-bar-chart' } },
      { path: 'customers', detail: { label: 'Customers', iconClass: 'oj-ux-ico-contact-group' } },
      { path: 'transactions', detail: { label: 'Transactions', iconClass: 'oj-ux-ico-bar-chart' } }
    ];

    // Router setup
   let router = CoreRouter.rootInstance || new CoreRouter(navRoutes, {
  urlAdapter: new UrlParamAdapter()
});
CoreRouter.rootInstance = router;

router.sync();
window.router = router;

this.moduleAdapter = new ModuleRouterAdapter(router);
this.selection = new KnockoutRouterAdapter(router);
    // Nav Data Provider (default to public)
    this.navDataProvider = ko.observable(new ArrayDataProvider(navPublic, { keyAttributes: "path" }));

    // Switch navigation based on role
    this.setNavForRole = function (role) {
      switch (role) {
        case 'Admin':
          self.navDataProvider(new ArrayDataProvider(navAdmin, { keyAttributes: "path" }));
          break;
        case 'User':
          self.navDataProvider(new ArrayDataProvider(navUser, { keyAttributes: "path" }));
          break;
        default:
          self.navDataProvider(new ArrayDataProvider(navPublic, { keyAttributes: "path" }));
      }
    };

    // Side drawer toggle
    this.sideDrawerOn = ko.observable(false);
    this.mdScreen.subscribe(() => self.sideDrawerOn(false));
    this.toggleDrawer = () => {
      self.sideDrawerOn(!self.sideDrawerOn());
    };

    // App branding and user info
    this.appName = ko.observable("My Static Login App");
    this.userLogin = ko.observable("");

    // Footer links
    this.footerLinks = [
      { name: 'About Oracle', linkId: 'aboutOracle', linkTarget: 'https://www.oracle.com/corporate/' },
      { name: "Contact Us", id: "contactUs", linkTarget: "https://www.oracle.com/corporate/contact/" },
      { name: "Legal Notices", id: "legalNotices", linkTarget: "https://www.oracle.com/legal/" },
      { name: "Terms Of Use", id: "termsOfUse", linkTarget: "https://www.oracle.com/legal/terms.html" },
      { name: "Your Privacy Rights", id: "yourPrivacyRights", linkTarget: "https://www.oracle.com/legal/privacy/" }
    ];

    // Check sessionStorage for saved user and set UI accordingly
    const userObj = JSON.parse(sessionStorage.getItem('user') || '{}');
    if (userObj.username && userObj.custType) {
      this.userLogin(userObj.username);
      this.setNavForRole(userObj.custType);
    } else {
      this.setNavForRole(); // Public view
    }
  }

  // Complete bootstrap
  Context.getPageContext().getBusyContext().applicationBootstrapComplete();

  return ControllerViewModel;
});
