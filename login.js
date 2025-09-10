define(['knockout', 'ojs/ojrouter', '../appController'], function (ko, Router, appController) {
  function LoginViewModel() {
    var self = this;

    self.username = ko.observable('');
    self.password = ko.observable('');
    self.error = ko.observable('');

    const users = {
      admin: { password: 'admin123', custType: 'Admin' },
      Aarav: { password: 'aarav', custType: 'User' }
    };

    self.login = function () {
      const user = users[self.username()];
      if (user && user.password === self.password()) {
        const userObj = {
          username: self.username(),
          custType: user.custType
        };

        // Store in sessionStorage
        sessionStorage.setItem('user', JSON.stringify(userObj));

        // Update appController observables
        appController.userLogin(userObj.username);
        appController.setNavForRole(userObj.custType);

        // Redirect to stocks for Admin, dashboard for User
        if (userObj.custType === 'Admin') {
          Router.rootInstance.go('stocks');
        } else {
          Router.rootInstance.go('dashboard');
        }
        self.error('');
      } else {
        self.error("Invalid username or password.");
      }
    };
  }

  return LoginViewModel;
});