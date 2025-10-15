import { DatePipe } from "@angular/common"
import { Business } from "./business.model"
import { User } from "./user.model"

export interface Favorite {
    id?:number
    user:User
    business:Business
    createDate:DatePipe
}
