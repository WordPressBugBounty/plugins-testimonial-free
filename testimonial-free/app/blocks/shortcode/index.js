import registerTranslatedBlockType from "../shared/registerTranslatedBlockType";
import { isActiveBlock } from "@testimonial/controls";
import metadata from "./block.json";
import { TestimonialShortcodeBlockIcon } from "./icon";
import ShortcodeEdit from "./Edit";

const blockOptions = {
	...metadata,
	icon: TestimonialShortcodeBlockIcon,
	edit: ShortcodeEdit,
	save: () => null,
};

if (isActiveBlock(blockOptions.name)) {
	registerTranslatedBlockType(metadata, blockOptions);
}
