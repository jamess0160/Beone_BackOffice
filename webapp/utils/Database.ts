import { CantinaTypes } from "bti_framework/modules/Cantina/types"

export namespace Database {

    export interface Users {
        IdUser: number
        Name: string
        Login: string
        Password: string
        CreatedDate: string
        UpdatedDate: string
    }

    export interface UserGroups {
        IdUserGroup: number
        Description: string
        CreatedDate: string
        UpdatedDate: string
    }

    export interface UsersXUserGroups {
        IdUserXUserGroup: number
        IdUserGroup: number
        IdUser: number
        CreatedDate: string
    }

    export interface PasswordRecoverys {
        IdPasswordRecovery: number
        IdUserAsk: number
        DateEventAsk: string
        Approved: boolean
        IdUserApproved: number
        DateEventApproved: string
        IdUserChange: number
        CreatedDate: string
    }

    export interface Permissions {
        IdPermission: number
        IdUserGroup: number
        Key: string
        CreatedDate: string
    }

    export interface Subscriptions {
        IdSubscription: number
        IdUser: number
        CreatedDate: string
        UpdatedDate: string
    }

    export interface Categories {
        IdCategory: number
        Description: string
        CreatedDate: string
        UpdatedDate: string
    }

    export interface Authors {
        IdAuthor: number
        Name: string
        CreatedDate: string
        UpdatedDate: string
    }

    export interface Books {
        IdBook: number
        IdCategory: number
        IdAuthor: number
        Title: string
        Reserved: boolean
        CreatedDate: string
        UpdatedDate: string
    }

    export interface BookBorrows {
        IdBookBorrow: number
        IdBook: number
        IdSubscription: number
        BorrowDate: string
        ExpectedReturnDate: string
        ReturnDate: string
        CreatedDate: string
        UpdatedDate: string
    }

    export interface BookReserves {
        IdBookReserve: number
        IdBook: number
        IdSubscription: number
        Finished: boolean
        CreatedDate: string
        UpdatedDate: string
    }

    export interface LateFines {
        IdPaidFine: number
        IdBookBorrow: number
        PaidDate: string
        FineValue: number
        CreatedDate: string
        UpdatedDate: string
    }

    export interface SalesAppointments {
        IdSalesAppointment: number
        IdUser: number
        ClientName: string
        AmountCharged: number
        PaymentMethod: CantinaTypes.PaymentMethods
        Observation: string
        CreatedDate: string | Date
        UpdatedDate: string | Date
    }

    export interface StockItems {
        IdStockItem: number
        Description: string
        TotalQuantity: number
        UnitySalesValue: number
        UnityCost: number
        ExpirationDate: string | Date
        CreatedDate: string | Date
        UpdatedDate: string | Date
    }

    export interface StockConsumptions {
        IdStockConsumtion: number
        IdStockItem: number
        IdSalesAppointment: number
        Quantity: number
        SaleValue: number
    }
}