"use strict";

(function () {
  const base = "/api";

  async function request(method, path, body) {
    const opts = {
      method,
      credentials: "include",
      headers: { "Accept": "application/json" }
    };
    if (body !== undefined) {
      opts.headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(body);
    }
    let res;
    try {
      res = await fetch(base + path, opts);
    } catch (networkErr) {
      const err = new Error("Network error. Check your connection.");
      err.cause = networkErr;
      err.network = true;
      throw err;
    }
    let data = null;
    const text = await res.text();
    if (text) {
      try {
        data = JSON.parse(text);
      } catch (_err) {
        data = null;
      }
    }
    if (!res.ok) {
      const err = new Error((data && data.error) || `Request failed (${res.status}).`);
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  }

  window.CloudAPI = {
    register: (username, password) => request("POST", "/auth/register", { username, password }),
    login: (username, password) => request("POST", "/auth/login", { username, password }),
    logout: () => request("POST", "/auth/logout"),
    me: () => request("GET", "/auth/me"),
    getSave: () => request("GET", "/save"),
    putSave: (save_data) => request("PUT", "/save", { save_data }),
    deleteSave: () => request("DELETE", "/save")
  };
})();
