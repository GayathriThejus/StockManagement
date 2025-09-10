// appState.js
define(['knockout'], function (ko) {
  return {
    userRole: ko.observable(null),      // shared observable for role
    userLogin: ko.observable(null),     // shared username if needed
  };
});
