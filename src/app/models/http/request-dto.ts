import { RequestType } from "../../utilities/request-type";

export interface RequestDto<T>
{
    apiType: RequestType,
    url: string,
    data: T | null,
    accessToken: string | null
}