import {
    IsArray,
    IsEnum,
    IsMongoId,
    IsNotEmpty,
    ValidateIf,
} from 'class-validator';

import { QuestState } from '../../common/enums/quest-state.enum';

export class UpdateMoverDto {
    @IsEnum(QuestState)
    questState: QuestState;

    @ValidateIf((o) => {
        return o.questState === QuestState.Loading;
    })
    @IsArray()
    @IsNotEmpty()
    @IsMongoId({ each: true })
    items: string[];
}
