// we added this to practice custom contorl , it does not have any relation with project , we used this custom control in patient view
sap.ui.define([
    "sap/ui/core/Control"
],(Control)=>{
    "use strict";

    return Control.extend('com.te.project1.control.helloControl',{
        //step1: define metadata ( proerties of control)
        metadata:{
            properties:{
                name:{type:'string', defaultValue:"world"},
                color:{type:'string', defaultValue:"red"}
            }
        },

        //step2: define how your control looks
        renderer:{
            render(oRm,oControl){
                //oRm => render manager , ui5 tool which writes HTML
                //oControl => this control instance
                oRm.openStart("div",oControl)  // <div id=".." >
                oRm.style("color",oControl.getColor()); //text color
                oRm.style('font-size','18px');
                oRm.openEnd(); //finishes opening tag

                 // Write text inside div
                oRm.text("Hello" +oControl.getName() + "!");
                oRm.close("div")  //</div>
            }
        }
    })
})