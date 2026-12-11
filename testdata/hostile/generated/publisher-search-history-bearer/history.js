    }

    function callCloudSearchHistory(method, queryParams, body, onSuccess, onError) {
      var token = localStorage.getItem('access_token');
      var email = localStorage.getItem('email');
      var username = localStorage.getItem('username');
      var headers = {};
      if (body) headers['Content-Type'] = 'application/json';
      if (token) headers['Authorization'] = 'Bearer ' + token;
      if (email) headers['X-User-Email'] = email;
      if (username) headers['X-User-Username'] = username;

      var authUrl = 'https://developer-console.yakhub.com.tr/api/yaktube/search-history' + (queryParams || '');
      var historyPath = '/search-history' + (queryParams || '');

      var options = {
        method: method,
        headers: headers,
        credentials: 'include'
      };
      if (body) options.body = JSON.stringify(body);

      if (!isOfficialYakTubeServer()) {
        fetchPluginJson(historyPath, options)
          .then(function (data) {
            if (typeof onSuccess === 'function') onSuccess(data);
          })
