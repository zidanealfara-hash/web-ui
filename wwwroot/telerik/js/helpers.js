(function() {
    window.scrollNavLinkIntoView = (href) => {
        const sidebar = document.querySelector(".kd-sidebar");
        const anchor = sidebar ? sidebar.querySelector("a[href='" + href + "']") : null;

        if (anchor) {
            anchor.scrollIntoView({
                block: "center"
            });
        }
    };

    window.initFeedbackForm = () => {
        const feedbackForm = document.querySelector("feedback-form");
        const isHidden = feedbackForm && feedbackForm.shadowRoot.querySelector(".p-ff-hiden");

        if (isHidden && feedbackForm.reinit instanceof Function) {
            feedbackForm.reinit();
        }
    }
})();
