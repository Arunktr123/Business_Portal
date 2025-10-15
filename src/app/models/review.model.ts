import { DatePipe } from "@angular/common"
import { Business } from "./business.model"
import { User } from "./user.model"

export interface Review {
    id?:number
    rating:number
    comment:string
    business:Business
    createdDate?:DatePipe
    user:User

}
