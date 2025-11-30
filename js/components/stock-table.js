// ================================================
// COMPONENT: ba-stock-table (FINAL VERSION)
// ================================================
Vue.component("ba-stock-table", {
  template: "#tpl-stock-table",

  // PROPS sesuai index.html
  props: {
    upbjjList: Array,
    kategoriList: Array,
    stok: Array,
  },

  data() {
    return {
      filter: {
        upbjj: "",
        kategori: "",
        stockAlert: "",
      },

      sortBy: "",

      // stok internal reactive copy
      stocks: [],

      // FORM TAMBAH NEW ITEM
      newItem: {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
      },

      // EDIT
      editingIndex: null,
      editModel: {},

      lastFilterUpbjj: "",
    };
  },

  // Sync props.stok → internal stocks
  created() {
    this.stocks = JSON.parse(JSON.stringify(this.stok || []));
  },

  watch: {
    // jika parent update stok
    stok: {
      handler(newVal) {
        this.stocks = JSON.parse(JSON.stringify(newVal || []));
      },
      deep: true,
    },

    // reset kategori saat UT-Daerah berubah
    "filter.upbjj"(nv) {
      this.lastFilterUpbjj = nv;
      this.filter.kategori = "";
    },
  },

  computed: {
    filteredStocks() {
      let out = this.stocks;

      // Filter UT
      if (this.filter.upbjj)
        out = out.filter((s) => s.upbjj === this.filter.upbjj);

      // Filter Kategori
      if (this.filter.kategori)
        out = out.filter((s) => s.kategori === this.filter.kategori);

      // Alert stok
      if (this.filter.stockAlert === "below")
        out = out.filter((s) => s.qty < s.safety);

      if (this.filter.stockAlert === "zero")
        out = out.filter((s) => s.qty === 0);

      // Sorting
      if (this.sortBy === "judul")
        out = out.slice().sort((a, b) => a.judul.localeCompare(b.judul));

      if (this.sortBy === "qty")
        out = out.slice().sort((a, b) => a.qty - b.qty);

      if (this.sortBy === "harga")
        out = out.slice().sort((a, b) => a.harga - b.harga);

      return out;
    },
  },

  methods: {
    formatCurrency(v) {
      if (typeof v !== "number") return v;
      return v.toLocaleString("id-ID");
    },

    resetFilters() {
      this.filter.upbjj = "";
      this.filter.kategori = "";
      this.filter.stockAlert = "";
      this.sortBy = "";
    },

    // ==================================
    // CREATE NEW STOCK ITEM
    // ==================================
    addStock() {
      if (
        !this.newItem.kode ||
        !this.newItem.judul ||
        !this.newItem.kategori ||
        !this.newItem.upbjj ||
        !this.newItem.lokasiRak
      ) {
        alert("Harap isi semua field wajib!");
        return;
      }

      const obj = {
        kode: this.newItem.kode,
        judul: this.newItem.judul,
        kategori: this.newItem.kategori,
        upbjj: this.newItem.upbjj,
        lokasiRak: this.newItem.lokasiRak,
        harga: this.newItem.harga,
        qty: this.newItem.qty,
        safety: this.newItem.safety,
        catatanHTML: "",
      };

      this.stocks.push(obj);

      ApiService.saveStock(this.stocks).then(() => {
        this.$emit("save-stock", this.stocks);
      });

      // reset form
      this.newItem = {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
      };
    },

    // ==================================
    // EDIT STOCK
    // ==================================
    startEdit(idx) {
      this.editingIndex = idx;
      this.editModel = { ...this.stocks[idx] };
    },

    saveEdit() {
      if (this.editingIndex === null) return;

      Vue.set(this.stocks, this.editingIndex, this.editModel);

      this.editingIndex = null;
      this.editModel = {};

      ApiService.saveStock(this.stocks).then(() => {
        this.$emit("save-stock", this.stocks);
      });
    },

    cancelEdit() {
      this.editingIndex = null;
      this.editModel = {};
    },

    // ==================================
    // DELETE STOCK
    // ==================================
    confirmDelete(idx) {
      if (confirm("Hapus item ini?")) this.deleteStock(idx);
    },

    deleteStock(idx) {
      this.stocks.splice(idx, 1);

      ApiService.saveStock(this.stocks).then(() => {
        this.$emit("save-stock", this.stocks);
      });
    },
  },
});
