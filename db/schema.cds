namespace aging;

using { cuid } from '@sap/cds/common';

entity Materials {
  key MaterialID : String(20);
  Description    : String(100);
  UoM            : String(10);

  // One material can have many stocks
  Stocks : Composition of many Stocks on Stocks.material = $self;
}

entity Stocks : cuid {
  Plant    : String(10);
  Batch    : String(20);
  Quantity : Integer;
  GRDate   : Date;

  // Association back to Materials
  material : Association to Materials;
}
