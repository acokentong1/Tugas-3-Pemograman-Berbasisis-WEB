// js/services/api.js
var ApiService = (function () {
  var cache = null;
  return {
    loadData: function () {
      if (cache) return Promise.resolve(cache);
      return fetch("./data/dataBahanAjar.json")
        .then((res) => res.json())
        .then((json) => {
          cache = json;
          return cache;
        });
    },
    // update cache (local only)
    saveStock: function (newStockArray) {
      if (!cache) cache = {};
      cache.stok = newStockArray;
      return Promise.resolve(cache.stok);
    },
    addDO: function (newDO) {
      if (!cache) cache = {};
      cache.tracking = cache.tracking || [];
      // store as object mapping DOxxx => data for compatibility with input format
      var ob = {};
      ob[newDO.nomor] = newDO;
      cache.tracking.push(ob);
      return Promise.resolve(ob);
    },
  };
})();
