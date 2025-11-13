sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "com/te/project1/model/formatter"
],(Controller, formatter)=>{
    "use strict";

    return Controller.extend("com.te.project1.controller.AdmissionDetail",{
        formatter: formatter  ,
        onInit(){
            this.getOwnerComponent().getRouter().getRoute('RouteAdmissionDetail').attachPatternMatched(this._onPatternMatched, this)
            
        },
        _onPatternMatched(oEvent){
            const oArgs = oEvent.getParameter('arguments');
            const oModel = this.getOwnerComponent().getModel();
         
           
                const sAdmissionId = oArgs.admissionId;
                const sPath = `/Admissions(${sAdmissionId})`;
                    this.getView().bindElement({
                    path:sPath,
                    parameters:{
                        expand:'patient'
                    }
                })
          
            this.setFclLayout("TwoColumnsMidExpanded")

        },
       
        setFclLayout(layout){
            const oFcl = this.getView().getParent().getParent();
            if(oFcl){
                oFcl.setLayout(layout)
            }
        },
        closeDetail(){
            this.setFclLayout('OneColumn')
        }
    })
})