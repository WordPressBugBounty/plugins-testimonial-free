import registerTranslatedBlockType from "../shared/registerTranslatedBlockType";
import { isActiveBlock } from "@testimonial/controls";
import metadata from "./block.json";
import { TestimonialGroupIcon } from "./icon";
import Edit from "./Edit";
import Save from "./Save";

const blockOptions = {
	...metadata,
	icon: TestimonialGroupIcon,
	edit: Edit,
	save: Save,
};

const registerBlockTypeFn = () => {
	if (isActiveBlock(blockOptions.name)) {
		registerTranslatedBlockType(metadata, blockOptions);
	}
};

registerBlockTypeFn();
