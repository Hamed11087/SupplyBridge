export type Status='Draft'|'Submitted'|'Approved'|'Rejected'|'Converted to RFQ'|'Pending'|'Confirmed'|'In Progress'|'Completed'|'Cancelled'|'Not Started'|'In Transit'|'Partially Delivered'|'Delivered'|'Delayed';
export type Request={id:string;title:string;project:string;department:string;requester:string;budget:number;priority:'Low'|'Normal'|'High'|'Urgent';date:string;status:Status;reason?:string};
export type Supplier={id:string;name:string;category:string;contact:string;city:string;rating:number;status:'Active'|'Inactive'|'Under Review'};
export type RFQ={id:string;requestId:string;title:string;project:string;supplierIds:string[];status:string;winnerQuoteId?:string};
export type Quote={id:string;rfqId:string;supplierId:string;price:number;days:number;terms:string;warranty:string};
export type Order={id:string;quoteId:string;supplierId:string;project:string;value:number;expected:string;status:Status;deliveryStatus:Status;actual?:string;note?:string};
export type Activity={id:string;text:string;date:string;user:string};
