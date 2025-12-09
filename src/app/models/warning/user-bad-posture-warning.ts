import { BadPostureWarning } from "./bad-posture-warning"

export interface UserBadPostureWarning {
    id: string,       
    happenedOn: Date,
    userId: string,
    badPostureWarningID: string,
    durationSeconds: number,
    badPostureWarning: BadPostureWarning
}
