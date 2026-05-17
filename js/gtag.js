window.dataLayer = window.dataLayer || [];

function gtag() {
      dataLayer.push(arguments);
}
gtag('js', new Date());

gtag('config', 'AW-10845413366');

function gtag_report_conversion(url) {
      var callback = function () {
            if (typeof (url) != 'undefined') {
                  window.open(url, '_blank');
            }
      };
      gtag('event', 'conversion', {
            'send_to': 'AW-10845413366/TC5TCJi8n5wcEPa_v7Mo',
            'event_callback': callback
      });
      return false;
}