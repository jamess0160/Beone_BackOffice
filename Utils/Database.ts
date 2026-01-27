export namespace Database {

    export interface Users {
        IdUser: number
        Name: string
        Login: string
        Password: string
        Cellphone: string
        LastLogin: string | Date
        CreatedDate: string | Date
        UpdatedDate: string | Date
    }

    export interface UserGroups {
        IdUserGroup: number
        Description: string
        CreatedDate: string | Date
        UpdatedDate: string | Date
    }

    export interface UsersXUserGroups {
        IdUserXUserGroup: number
        IdUserGroup: number
        IdUser: number
        CreatedDate: string | Date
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
        ExpirationDate: string | Date
        CreatedDate: string | Date
        UpdatedDate: string | Date
    }

    export interface Categories {
        IdCategory: number
        Description: string
        CreatedDate: string | Date
        UpdatedDate: string | Date
    }

    export interface Authors {
        IdAuthor: number
        Name: string
        CreatedDate: string | Date
        UpdatedDate: string | Date
    }

    export interface Books {
        IdBook: number
        IdCategory: number
        IdAuthor: number
        Title: string
        Reserved: boolean
        CreatedDate: string | Date
        UpdatedDate: string | Date
    }

    export interface BookBorrows {
        IdBookBorrow: number
        IdBook: number
        IdSubscription: number
        BorrowDate: string | Date
        ExpectedReturnDate: string | Date
        ReturnDate: string | Date
        CreatedDate: string | Date
        UpdatedDate: string | Date
    }

    export interface BookReserves {
        IdBookReserve: number
        IdBook: number
        IdSubscription: number
        Finished: boolean
        CreatedDate: string | Date
        UpdatedDate: string | Date
    }

    export interface LateFines {
        IdLateFine: number
        IdBookBorrow: number
        PaidDate: string | Date
        FineValue: number
        CreatedDate: string | Date
        UpdatedDate: string | Date
    }

    export interface SalesAppointments {
        IdSalesAppointment: number
        IdUser: number
        ClientName: string
        ClientCellphone: string
        PaymentMethod: string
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