
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    'sap/m/MessageToast'
], (Controller, MessageToast) =>{
    "use strict";

    return Controller.extend("com.te.project1.controller.patientDetail", {
        onInit(){
            MessageToast.show("Patient detail  page loaded");
            this.getOwnerComponent().getRouter().getRoute('RoutePatientDetail').attachPatternMatched(this._onAttachPatternMatched, this);

        },
        _onAttachPatternMatched(oEvent){
            const sPatient = oEvent.getParameter('arguments').patientId;
            const sPath = `/Patients(${sPatient})`   ///Patients(1002)
            console.log(sPath)

            this.getView().bindElement({
                path:sPath,
                parameters:{
                    expand:"department"
                }
            })

            // for FCL
            const oFcl = this.getView().getParent().getParent();
            if(oFcl.setLayout){
                oFcl.setLayout("TwoColumnsMidExpanded")
            }
        },

        //close detail section
        closeDetail(){
            const oFcl = this.getView().getParent().getParent();
            oFcl.setLayout('OneColumn')
        }
    })


})