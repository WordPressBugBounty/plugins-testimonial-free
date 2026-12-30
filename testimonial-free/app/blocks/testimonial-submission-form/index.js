import registerTranslatedBlockType from "../shared/registerTranslatedBlockType";
import { isActiveBlock } from "@testimonial/controls";
import metadata from "./block.json";
import { SubmissionFormBlockIcon } from "./icon";
import Edit from "./Edit";

const blockOptions = {
	...metadata,
	icon: SubmissionFormBlockIcon,
	edit: Edit,
	save: () => null,
};

const registerBlockTypeFn = () => {
	if (isActiveBlock(blockOptions.name)) {
		registerTranslatedBlockType(metadata, blockOptions);
	}
};

registerBlockTypeFn();
