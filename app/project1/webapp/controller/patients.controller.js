
sap.ui.define([
    "sap/ui/core/mvc/Controller",
    'sap/m/MessageToast'
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("com.te.project1.controller.patients", {
        onInit() {
            MessageToast.show("Patient page loaded")
        },
        onPatientClick(oEvent) {
            const oItem = oEvent.getParameter('listItem');
            const sPath = oItem.getBindingContext().getPath();  //  '/Patients(1002)'
            var sPatientId = sPath.match(/\((.*?)\)/)[1]; // extracts 1002
            this.getOwnerComponent().getRouter().navTo('RoutePatientDetail', {
                patientId: sPatientId
            })

        },
        onAddPatientPress: function () {
            if (!this._oDialog) {
                this._oDialog = new sap.m.Dialog({
                    title: "Add Patient + Admission",
                    content: [
                        new sap.m.Input("inpID", { placeholder: "Patient ID" }),
                        new sap.m.Input("inpFirstName", { placeholder: "First Name" }),
                        new sap.m.Input("inpLastName", { placeholder: "Last Name" }),
                        new sap.m.Input("inpAge", { placeholder: "Age", type: "Number" }),
                        new sap.m.Input("inpGender", { placeholder: "Gender" }),
                        new sap.m.Input("inpAdmissionID", { placeholder: "Admission ID" }),
                        new sap.m.Input("inpBedID", { placeholder: "Bed ID" })
                    ],
                    beginButton: new sap.m.Button({
                        text: "Save",
                        press: () => { this._onSavePatient(); } // ✅ Use arrow function
                    }),
                    endButton: new sap.m.Button({
                        text: "Cancel",
                        press: () => { this._oDialog.close(); }
                    })
                });
                this.getView().addDependent(this._oDialog);
            }
            this._oDialog.open();
        },
        //save logic -- deep insert
        _onSavePatient: function() {
            const oListBinding = this.getOwnerComponent().getModel().bindList("/Patients");

            const oContext = oListBinding.create({
                ID: sap.ui.getCore().byId("inpID").getValue(),
                firstName: sap.ui.getCore().byId("inpFirstName").getValue(),
                lastName: sap.ui.getCore().byId("inpLastName").getValue(),
                age: parseInt(sap.ui.getCore().byId("inpAge").getValue(), 10),
                gender: sap.ui.getCore().byId("inpGender").getValue(),
                status: "Admitted",
                admissions: [
                    {
                        ID: sap.ui.getCore().byId("inpAdmissionID").getValue(),
                        admitAt: new Date().toISOString(),
                        status: "Active",
                        bed_ID: sap.ui.getCore().byId("inpBedID").getValue()
                    }
                ]
            });

            oContext.created().then(() => {
                sap.m.MessageToast.show("Patient + Admission created!");
                this.getOwnerComponent().getModel().refresh()
                this._oDialog.close();
            }).catch(err => {
                sap.m.MessageToast.show("Error: " + err.message);
            });
        },

    })


})