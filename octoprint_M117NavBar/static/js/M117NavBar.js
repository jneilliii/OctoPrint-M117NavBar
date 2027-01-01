$(function() {
    function M117NavBarViewModel(parameters) {
        var self = this;
		
		self.loginState = parameters[0];

		self.onDataUpdaterPluginMessage = function(plugin, data) {
            if (plugin != "M117NavBar") {
				// console.log('Ignoring '+plugin);
                return;
            }
			
			if(data.type == "popup") {
				// console.log(data.msg);
				$("#M117NavBar").text(data.msg);
			}
		}

    }

    OCTOPRINT_VIEWMODELS.push({
        construct: M117NavBarViewModel,
        dependencies: ["loginStateViewModel"],
        elements: ["#M117NavBarMenu"]}
    );
});