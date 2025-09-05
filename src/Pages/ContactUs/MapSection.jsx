import React from "react";

function MapSection() {
  return (
    <>
      <div className="map-wrap">
        <iframe
          className="iframe"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5594.816173015858!2d80.63392332384238!3d7.450594995684605!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae35b34c07788ed%3A0xdd55306703602428!2sAlayaya%2C%20Matale%2C%20Sri%20Lanka!5e0!3m2!1sen!2s!4v1756720486208!5m2!1sen!2s"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Google Map"
        ></iframe>
      </div>
    </>
  );
}

export default MapSection;
