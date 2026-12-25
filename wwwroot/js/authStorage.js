window.authStorage = {
    saveFullTokens: function (access, refresh) {        
        localStorage.setItem("access_token", access);
        localStorage.setItem("refresh_token", refresh);        
    },

    saveTokens: function (access, refresh, expireInMinutes) {
        const expireAt = new Date();
        expireAt.setMinutes(expireAt.getMinutes() + expireInMinutes);

        localStorage.setItem("access_token", access);
        localStorage.setItem("refresh_token", refresh);
        localStorage.setItem("access_expire_at", expireAt.toISOString());
    },

    getAccessToken: function () {
        const expire = new Date(localStorage.getItem("access_expire_at"));
        if (new Date() > expire) return null;
        return localStorage.getItem("access_token");
    },

    getRefreshToken: function () {
        return localStorage.getItem("refresh_token");
    },

    clearTokens: function () {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        localStorage.removeItem("access_expire_at");
    }
};
