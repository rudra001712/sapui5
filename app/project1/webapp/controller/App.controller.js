sap.ui.define([
  "sap/ui/core/mvc/Controller"
], (BaseController) => {
  "use strict";

  return BaseController.extend("com.te.project1.controller.App", {
      onInit() {
      },
      onToggleSideNav(){
        const oSideNav = this.byId('sideNavigation');
        oSideNav.setExpanded(!oSideNav.getExpanded());

      },
      onItemSelect(oEvent){
        const sKey = oEvent.getParameter("item").getKey();
        this.getOwnerComponent().getRouter().navTo(sKey);

        // collapse side menu
        const oSideNav = this.byId('sideNavigation');
        oSideNav.setExpanded(false);
      }
  });
});