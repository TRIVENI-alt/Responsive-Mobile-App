sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], function (Controller, JSONModel) {
    "use strict";

    return Controller.extend("com.triveni.mobile.responsive.controller.View1", {

        onInit: function () {
            var oSelectedModel = new JSONModel({});
            this.getView().setModel(oSelectedModel, "selected");
        },

        onProductSelect: function (oEvent) {
            var oItem = oEvent.getParameter("listItem");
            var oProduct = oItem.getBindingContext().getObject();

            this.getView().getModel("selected").setData(oProduct);
            this.byId("iconTabBar").setSelectedKey("details");
        }

    });
});