export enum enmListType {
  MemberType = 1000,
  ClassificationLevel = 2000,
  ConnectionStatus = 3000,
  ActivityConditionType = 4000,
  ActivityStatus = 5000
}

export enum enmMemberType {
  SystemManager = 1001,
  Administration = 1002,
  Referent = 1003,
  ProjectManager = 1004,
  Inspector = 1005,
  Accountant = 1006,
  MainCoordinator = 1007,
  Coordinator = 1008,
}

export enum enmConnectionStatus {
  Opened = 3001,
  Complete = 3002,
  MisDocuments = 3003,
  Canceled = 3004,
}

export enum ActivityConditionType {
  Duration = 4001,
  ParticipantQuantity = 4002,
}


export enum enmActivityStatus {
  Created = 5001,
  Canceled = 5002,
  WorkPlansConfirmed = 5003,
  ReadyToSend = 5004,
  ApprovalPassed = 5005,
  AdminintrationConfirmed = 5006,
  AdminintrationRejected = 5007,
  AdminintrationExceptionalConfirmed = 5008,
  AccountantRejected = 5009
}

export enum enmStockStatus {
  Ready = 6001,
  Canceled = 6002,
  Sended = 6003,
  AccountantReview = 6004,
  AccountantConfirmed = 6005,
  Completed = 6006
}
