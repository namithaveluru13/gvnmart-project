sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("gvnmart.controller.Detail", {

        onInit: function () {
            var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            oRouter.getRoute("detail").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            var sId = oEvent.getParameter("arguments").id;
            var oModel = this.getView().getModel();
            var aProducts = oModel.getProperty("/products");

            var oSelected = aProducts.find(function (item) {
                return item.id === sId;
            });

            if (!oSelected) { return; }

            var oDetailModel = new sap.ui.model.json.JSONModel({

                header: {
                    id:          oSelected.id,
                    name:        oSelected.name,
                    category:    oSelected.category,
                    subcategory: oSelected.subcategory,
                    status:      oSelected.status,
                    rating:      oSelected.rating
                },

                basicRows: [
                    { field: "Category", value: oSelected.category },
                    { field: "Price",    value: "\u0024" + oSelected.price },
                    { field: "Stock",    value: oSelected.stock },
                    { field: "Brand",    value: oSelected.brand }
                ],

                supplierRows: [
                    { field: "Supplier",       value: oSelected.supplier },
                    { field: "Contact",        value: oSelected.contact },
                    { field: "PO Number",      value: oSelected.poNumber },
                    { field: "Last Restocked", value: oSelected.lastRestocked },
                    { field: "Payment Terms",  value: oSelected.paymentTerms }
                ],

                pricingRows: [
                    { field: "MRP",                     value: "\u0024" + oSelected.mrp },
                    { field: "Selling Price",           value: "\u0024" + oSelected.sellingPrice },
                    { field: "Discount",                value: oSelected.discount },
                    { field: "GST (%)",                 value: oSelected.gst },
                    { field: "Final Price (incl. GST)", value: "\u0024" + oSelected.finalPrice }
                ],

                specRows: [
                    { field: "Material",          value: oSelected.material },
                    { field: "Weight",            value: oSelected.weight },
                    { field: "Dimensions",        value: oSelected.dimensions },
                    { field: "Color",             value: oSelected.color },
                    { field: "Country of Origin", value: oSelected.countryOfOrigin }
                ],

                inventoryRows: [
                    { field: "Stock Qty",  value: oSelected.stockQty },
                    { field: "Location",   value: oSelected.location },
                    { field: "Warehouse",  value: oSelected.warehouse }
                ],

                auditRows: [
                    { field: "Created By",    value: oSelected.createdBy },
                    { field: "Created On",    value: oSelected.createdOn },
                    { field: "Last Modified", value: oSelected.lastModified }
                ]
            });

            this.getView().setModel(oDetailModel, "detail");
        },

        onBack: function () {
            sap.ui.core.UIComponent.getRouterFor(this).navTo("main");
        }
    });
});