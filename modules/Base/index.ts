import { Base_UsersXUserGroups_route } from "./routes/UsersXUserGroups/UsersXUserGroups.route";
import { Base_Users_route } from "./routes/Users/Users.route";
import { Base_UserGroups_route } from "./routes/UserGroups/UserGroups.route";
import { Base_Utils_route } from "./routes/Utils/Utils.route";
import { Base_Cache_route } from "./routes/Cache/Cache.route";

export const BaseModule = [
	Base_UserGroups_route,
	Base_UsersXUserGroups_route,
	Base_Users_route,
	Base_Utils_route,
    Base_Cache_route,
];
