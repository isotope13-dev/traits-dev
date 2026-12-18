/*!
 * Ext JS Library 3.1.1
 * Copyright(c) 2006-2010 Ext JS, LLC
 */
Ext.Ajax.request({
    url: "../../src/locale/ext-lang-en.js",
    success: function(response) {
        eval(response.responseText);
    }
});
