sap.ui.define([
    "sap/ui/core/Control",
    "sap/m/SearchField",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Control, SearchField, Filter, FilterOperator) {
    "use strict";

    return Control.extend("gvnmart.control.SearchControl", {

        metadata: {
            properties: {
                tableId: { type: "string" }
            },
            aggregations: {
                _searchField: { type: "sap.m.SearchField", multiple: false, visibility: "hidden" }
            }
        },

        init: function () {
            var that = this;

            var oSearch = new SearchField({
                width: "70%",
                placeholder: "Search (ID, Name, Category, Price, Stock)",
                liveChange: function (oEvent) {
                    var sQuery = oEvent.getParameter("newValue");
                    that._applyFilter(sQuery);
                }
            });

            this.setAggregation("_searchField", oSearch);
        },

        // 🔥 GET VIEW HELPER
        _getView: function () {
            var oParent = this.getParent();
            while (oParent && !oParent.byId) {
                oParent = oParent.getParent();
            }
            return oParent;
        },

        // 🔍 FILTER LOGIC
        _applyFilter: function (sQuery) {

            var oView = this._getView();
            if (!oView) return;

            var oTable = oView.byId(this.getTableId());
            if (!oTable) return;

            var oBinding = oTable.getBinding("items");

            if (!sQuery) {
                oBinding.filter([]);
                return;
            }

            var sCleanQuery = sQuery.replace(/₹|\$|rs|Rs|\s/g, "");

            var aFilters = [];

            // TEXT
            aFilters.push(new Filter("name", FilterOperator.Contains, sQuery));
            aFilters.push(new Filter("category", FilterOperator.Contains, sQuery));

            // NUMERIC
            if (!isNaN(sCleanQuery)) {

                if (sQuery.includes("$")) {
                    aFilters = [
                        new Filter("price", FilterOperator.EQ, sCleanQuery)
                    ];
                } else {
                    aFilters.push(new Filter("id", FilterOperator.EQ, sCleanQuery));
                    aFilters.push(new Filter("price", FilterOperator.EQ, sCleanQuery));
                    aFilters.push(new Filter("stock", FilterOperator.EQ, sCleanQuery));
                }
            }

            var oFinalFilter = new Filter({
                filters: aFilters,
                and: false
            });

            oBinding.filter(oFinalFilter);
        },

        // 🔄 RESET
        clearSearch: function () {

            var oSearch = this.getAggregation("_searchField");
            oSearch.setValue("");

            var oView = this._getView();
            if (!oView) return;

            var oTable = oView.byId(this.getTableId());
            if (oTable) {
                oTable.getBinding("items").filter([]);
            }
        },

        renderer: function (oRM, oControl) {
            oRM.openStart("div", oControl);
            oRM.openEnd();

            oRM.renderControl(oControl.getAggregation("_searchField"));

            oRM.close("div");
        }

    });
});