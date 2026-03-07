using app.fashionShop from '../db/fashionShop';

service FashionShop_Service {
    entity Sections        as projection on fashionShop.Sections;

    @cds.redirection.target: true

    entity Fashion_Types   as projection on fashionShop.Fashion_Types;

    entity Fashion_Items   as projection on fashionShop.Fashion_Items;

    entity Srv_FashionShop as projection on fashionShop.YC_FashionShop;

    entity f4_FashionType  as projection on fashionShop.YC_FashionType;

}

@odata.draft.enabled
annotate fashionShop.Fashion_Items with @(UI: {

    // CreateHidden : true,
    // UpdateHidden : true,
    // DeleteHidden : true,

    HeaderInfo             : {
        $Type         : 'UI.HeaderInfoType',
        TypeName      : 'Online Fashion Shop',
        TypeNamePlural: 'Online Fashion Shop',
        Title         : {Value: 'Online Fashion ShopT'},
        Description   : {Value: 'Online Fashion ShopD'}
    },

    SelectionFields        : [
        fashionType_id,
        itemname,
        brand,
        size,
        price
    ],

    LineItem               : [
        {Value: fashionType.section.name},
        {Value: fashionType.typename},
        {Value: itemname},
        {Value: brand},
        {Value: size},
        {Value: price},
        {Value: currency_code}
    ],
    Facets                 : [
        {
            $Type : 'UI.CollectionFacet',
            ID    : '1',
            Label : 'Fashion Type & Section',
            Facets: [{
                $Type : 'UI.ReferenceFacet',
                Target: '@UI.FieldGroup#TypeSection',
            }]
        },
        {
            $Type : 'UI.CollectionFacet',
            ID    : '2',
            Label : 'Fashion Item',
            Facets: [{
                $Type : 'UI.ReferenceFacet',
                Target: '@UI.FieldGroup#FItem'
            }]
        }
    ],

    FieldGroup #TypeSection: {Data: [
        {Value: fashionType_id},
        {
            Value                  : fashionType.typename,
            ![@Common.FieldControl]: #ReadOnly
        },
        {
            Value                  : fashionType.description,
            ![@Common.FieldControl]: #ReadOnly
        },
        {
            Value                  : fashionType.section.id,
            ![@Common.FieldControl]: #ReadOnly
        },
        {
            Value                  : fashionType.section.name,
            ![@Common.FieldControl]: #ReadOnly
        }
    ]},
    FieldGroup #FItem      : {Data: [
        {Value: id},
        {Value: itemname},
        {Value: brand},
        {Value: material},
        {Value: size},
        {Value: price},
        {Value: currency_code},
        {Value: isAvailable}
    ]}
});

annotate FashionShop_Service.Fashion_Items with { //same logic we can write in upper annotations , but for better understanding we have separated this ,you can see both annotaions are for fashion type entity so in real projects we wiil write at one place only
    fashionType @(
        title         : 'Fashion Type VH',
        sap.value.list: 'fixed-values',
        Common        : {
            ValueListWithFixedValues,
            ValueList: {
                CollectionPath: 'f4_FashionType',
                Parameters    : [
                    {
                        $Type            : 'Common.ValueListParameterInOut',
                        ValueListProperty: 'fashionTypeID',
                        LocalDataProperty: fashionType_id
                    },
                    {
                        $Type            : 'Common.ValueListParameterDisplayOnly',
                        ValueListProperty: 'sectionname'
                    },
                    {
                        $Type            : 'Common.ValueListParameterDisplayOnly',
                        ValueListProperty: 'fashionTypeName'
                    }
                ]

            },
        }
    )
}
