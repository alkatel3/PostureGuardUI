export interface PostureFrameResponse {
  imageBase64: string;
  isCorrectPosture: boolean;
  warnings: string[];
  details: PostureFrameResponseDetail
}

export interface PostureFrameResponseDetail {
  shoulderHeightDiffPx: number;
  headTiltSideDiffPx: number;
  pelvicTiltDiffx: number;
  sideLeanDiffPx: number;
  neckLengthPx: number;
  noseToShoulderPx: number;
  weightShiftDiffPx: number;
  armsRaised: boolean;
  neckAngle: number;
  backAngle: number;
}
