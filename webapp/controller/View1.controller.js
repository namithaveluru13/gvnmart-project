sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/Popover",
    "sap/m/VBox",
    "sap/m/Button",
    "sap/m/Image",
    "sap/m/Text",
    "sap/ui/model/Filter",
    "sap/ui/model/FilterOperator"
], function (Controller, Popover, VBox, Button, Image, Text, Filter, FilterOperator) {
    "use strict";

    return Controller.extend("gvnmart.controller.View1", {

        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("main").attachPatternMatched(this._onRouteMatched, this);

            var oMain = this.byId("mainContainer");
            this._originalContent = oMain.getItems().slice();
        },

        _onRouteMatched: function () {
            var oTable = this.byId("productTable");
            var oFacet = this.byId("facetFilter");
            var oSearch = this.byId("searchControl");

            if (oTable) {
                oTable.getBinding("items").filter([]);
            }

            if (oFacet) {
                oFacet.getLists().forEach(function (oList) {
                    oList.removeSelections(true);
                });
                oFacet.invalidate();
            }

            if (oSearch && oSearch.clearSearch) {
                oSearch.clearSearch();
            }

            var that = this;
            setTimeout(function () {
                that._updateProductCount();
            }, 100);
        },

        onProductSwitchPress: function (oEvent) {
            if (!this._oPopover) {

                this._oContentBox = new VBox({
                    alignItems: "Center"
                });

                this._oPopover = new Popover({
                    placement: "Bottom",
                    showHeader: false,
                    contentWidth: "250px",
                    content: new VBox({
                        items: [

                            new Button({
                                text: "Home",
                                width: "100%",
                                height: "100%",
                                press: function () {
                                    this._oPopover.close();

                                    var oMain = this.byId("mainContainer");
                                    oMain.removeAllItems();

                                    oMain.addItem(
                                        new VBox({
                                            width: "100%",
                                            height: "100%",
                                            alignItems: "Center",
                                            justifyContent: "Center",
                                            items: [
                                                new Image({
                                                    src: "images/gvn.jpeg",
                                                    width: "100%",
                                                    height: "100%"
                                                }),
                                                new Button({
                                                    text: "⬅ Back",
                                                    press: this._restoreMainContent.bind(this)
                                                })
                                            ]
                                        })
                                    );
                                }.bind(this)
                            }),

                            new Button({
                                text: "Overview",
                                width: "100%",
                                height: "100%",
                                press: function () {
                                    this._oPopover.close();

                                    var oMain = this.byId("mainContainer");
                                    oMain.removeAllItems();

                                    oMain.addItem(
                                        new VBox({
                                            width: "100%",
                                            height: "100%",
                                            alignItems: "Center",
                                            justifyContent: "Center",
                                            class: "sapUiMediumMargin",
                                            items: [
                                                new Text({
                                                    text: "🏬 GVN Mart – Overview",
                                                    textAlign: "Center",
                                                    width: "100%"
                                                }),
                                                new Text({
                                                    text: "GVN Mart is a modern retail platform offering products across groceries, electronics, fashion, and more.",
                                                    textAlign: "Center",
                                                    width: "100%"
                                                }),
                                                new Text({
                                                    text: "📅 Founded: 2022",
                                                    textAlign: "Center",
                                                    width: "100%"
                                                }),
                                                new Text({
                                                    text: "👨‍💼 Founder: Group of young entrepreneurs",
                                                    textAlign: "Center",
                                                    width: "100%"
                                                }),
                                                new Text({
                                                    text: "⭐ Rating: 4.5 / 5",
                                                    textAlign: "Center",
                                                    width: "100%"
                                                }),
                                                new Text({
                                                    text: "🏪 Branches: Hyderabad, Bangalore, Chennai, Mumbai",
                                                    textAlign: "Center",
                                                    width: "100%"
                                                }),
                                                new Text({
                                                    text: "🎯 Use: One-stop shopping, easy navigation, best prices, fast search",
                                                    textAlign: "Center",
                                                    width: "100%"
                                                }),
                                                new Button({
                                                    text: "⬅ Back",
                                                    press: this._restoreMainContent.bind(this)
                                                })
                                            ]
                                        })
                                    );
                                }.bind(this)
                            }),

                            this._oContentBox
                        ]
                    })
                });
            }

            this._oPopover.openBy(oEvent.getSource());
        },

        _restoreMainContent: function () {
            var oMain = this.byId("mainContainer");
            oMain.removeAllItems();

            this._originalContent.forEach(function (item) {
                oMain.addItem(item);
            });
        },

        onFacetFilter: function () {
            var oFacet = this.byId("facetFilter");
            var aLists = oFacet.getLists();
            var aFilters = [];

            aLists.forEach(function (oList) {
                var sKey = oList.getKey();
                var aSelectedItems = oList.getSelectedItems();

                if (aSelectedItems.length > 0) {
                    var aSubFilters = aSelectedItems.map(function (oItem) {
                        return new Filter(sKey, FilterOperator.EQ, oItem.getKey());
                    });

                    aFilters.push(new Filter({
                        filters: aSubFilters,
                        and: false
                    }));
                }
            });

            var oBinding = this.byId("productTable").getBinding("items");

            if (aFilters.length > 0) {
                oBinding.filter(new Filter({
                    filters: aFilters,
                    and: true
                }));
            } else {
                oBinding.filter([]);
            }

            this._updateProductCount();
        },

        onResetEvent: function () {
            var oTable = this.byId("productTable");
            var oFacet = this.byId("facetFilter");
            var oSearch = this.byId("searchControl");

            if (oTable) {
                var oBinding = oTable.getBinding("items");
                if (oBinding) {
                    oBinding.filter([]);
                }
            }

            if (oSearch && oSearch.clearSearch) {
                oSearch.clearSearch();
            }

            if (oFacet) {
                oFacet.getLists().forEach(function (oList) {
                    oList.setSelectedKeys({});
                });
                oFacet.invalidate();
            }

            this._updateProductCount();
        },

        onFacetReset: function () {
            this.onResetEvent();
        },

        _updateProductCount: function () {
            var oTable = this.byId("productTable");
            var oText = this.byId("productCountText");

            if (oTable && oText) {
                var oBinding = oTable.getBinding("items");
                var iCount = oBinding ? oBinding.getLength() : 0;
                oText.setText("Products: " + iCount);
            }
        },

        onViewPress: function (oEvent) {
            var oContext = oEvent.getSource().getBindingContext();
            if (!oContext) return;

            var sId = oContext.getProperty("id");

            this.getOwnerComponent().getRouter().navTo("detail", {
                id: sId
            });
        }

    });
});