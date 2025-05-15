import { Base_Cache_route } from "./routes/Cache/Cache.route";
import { Base_UserGroupNames_route } from "./routes/UserGroupNames/UserGroupNames.route";
import { Base_UserInGroups_route } from "./routes/UserInGroups/UserInGroups.route";
import { Base_Companys_route } from "./routes/Companys/Companys.route";
import { Base_PasswordRecoverys_route } from "./routes/PasswordRecovery/PasswordRecovery.route";
import { Base_Plants_route } from "./routes/Plants/Plants.route";
import { Base_ServerTime_route } from "./routes/ServerTime/ServerTime.route";
import { Base_Users_route } from "./routes/Users/Users.route";

export const BaseModule = [
    Base_Cache_route,
    Base_Companys_route,
    Base_Plants_route,
    Base_UserGroupNames_route,
    Base_UserInGroups_route,
    Base_Users_route,
    Base_ServerTime_route,
    Base_PasswordRecoverys_route,
]