import { Base_UsersXUserGroups_route } from "./routes/UsersXUserGroups/UsersXUserGroups.route";
import { Base_Users_route } from "./routes/Users/Users.route";
import { Base_UserGroups_route } from "./routes/UserGroups/UserGroupNames.route";

export const BaseModule = [
    Base_UserGroups_route,
    Base_UsersXUserGroups_route,
    Base_Users_route,
]