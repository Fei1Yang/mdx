/**
 * Listen inputs and update associated image previews when possible,
 * only input field selectors is accepted, image selectors are automatically
 * generated using the following format: "#img" + (POSITION + 1).toString()
 * @param  {Array.<string>} selectors Selectors for input fields
 */
function input_image_preview(selectors) {
    for (let i = 0; i < selectors.length; i++) {
        jQuery(selectors[i]).on("change", function (event) {
            const target = "#img" + (i + 1).toString()
            if (event.target.value.startsWith("http")) {
                jQuery(target).attr("src", event.target.value);
            } else {
                jQuery(target).attr("src", "");
            }
        })
    }
}