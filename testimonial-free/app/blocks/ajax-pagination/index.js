import registerTranslatedBlockType from "../shared/registerTranslatedBlockType";
import { isActiveBlock } from "@testimonial/controls";
import metadata from "./block.json";
import { AjaxPaginationBlockIcon } from "./icon";
import AjaxPaginationEdit from "./Edit";

const blockOptions = {
	...metadata,
	icon: AjaxPaginationBlockIcon,
	edit: AjaxPaginationEdit,
	save: () => null,
};

const registerBlockTypeFn = () => {
	if (isActiveBlock(blockOptions.name)) {
		registerTranslatedBlockType(metadata, blockOptions);
	}
};

registerBlockTypeFn();
