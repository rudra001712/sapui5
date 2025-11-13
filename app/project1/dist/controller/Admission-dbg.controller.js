sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "com/te/project1/model/formatter"
],(Controller, formatter)=>{
    "use strict";

    return Controller.extend("com.te.project1.controller.Admission",{
        formatter: formatter  ,
        onInit(){

        },
        //navigate to detail
        onAdmissionClick(oEvent){
            const oItem = oEvent.getParameter('listItem');
            const sPath = oItem.getBindingContext().getPath();
            const sAdmissionId = sPath.match(/\((.*?)\)/)[1];
            this.getOwnerComponent().getRouter().navTo('RouteAdmissionDetail',{
                admissionId:sAdmissionId
            });
        },
        //on Click of add button
        // onAddAdmission(){
        //     const oModel = this.getOwnerComponent().getModel();
        //     const oListBinding = oModel.bindList('/Admissions');

        //     const newAdmissionId = "A" + Date.now().toString().slice(-5);
        //     const newPatientId = "P" + Date.now().toString().slice(-5);

        //         const oContext = oListBinding.create({
                   
        //             status: "Active",
        //             admitAt:new Date(),
        //             patient: {
                       
        //                 firstName: "",
        //                 lastName: "",
        //                 age: 0,
        //                 gender: "",
        //                 status: "Admitted"
        //             }
        //         });
        //         console.log(oContext)
        //          // 2️⃣ Immediately bind the detail view to the new context
        //         this.getView().bindElement({
        //             path: oContext.getPath(),   // VERY IMPORTANT
        //             parameters: { expand: "patient" }
        //         });
        //     // Wait for the POST to complete successfully
        //         oContext.created().then(() => {
                
        //         }).catch((err) => {
        //             sap.m.MessageToast.show("Error creating record: " + err.message);
        //         });

        //         // this.getOwnerComponent().getRouter().navTo("RouteAdmissionDetail", {
        //         //     admissionId: newAdmissionId
        //         // });
        //          // 3️⃣ Optional: Navigate to detail route
        //                 this.getOwnerComponent().getRouter().navTo("RouteAdmissionDetail", {
        //                     contextPath: encodeURIComponent(oContext.getPath())
        //                 })
            
        // }
    })
})