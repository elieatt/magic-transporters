import { IsArray, IsEnum, IsMongoId, ValidateIf } from 'class-validator';

import { QuestState } from '../../common/enums/quest-state.enum';

export class UpdateMoverDto {
  @IsEnum(QuestState)
  questState: QuestState;

  @ValidateIf((o) => o.operation === QuestState.Loading)
  @IsArray()
  @IsMongoId({ each: true })
  items: string[];
}
