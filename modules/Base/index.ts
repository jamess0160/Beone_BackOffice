import { Base_UsersXUserGroups_route } from "./routes/UsersXUserGroups/UsersXUserGroups.route";
import { Base_Users_route } from "./routes/Users/Users.route";
import { Base_UserGroups_route } from "./routes/UserGroups/UserGroups.route";
import { Base_Utils_route } from "./routes/Utils/Utils.route";
import { Base_Cache_route } from "./routes/Cache/Cache.route";
import { Base_Permissions_route } from "./routes/Permissions/Permissions.route";
import { Base_PasswordRecoverys_route } from "./routes/PasswordRecovery/PasswordRecovery.route";

export const BaseModule = [
	Base_UserGroups_route,
	Base_UsersXUserGroups_route,
	Base_Users_route,
	Base_Utils_route,
    Base_Cache_route,
	Base_Permissions_route,
	Base_PasswordRecoverys_route,
];
