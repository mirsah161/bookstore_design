import React from 'react'
import loading from '../assets/loading.gif'

function Preloader() {
  return (
    <div style={styles.container}>
      <img src={loading} alt="Loading..." style={styles.image} />
    </div>
  );
}

const styles = {
  container: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff", 
    zIndex: 9999,
  },
  image: {
    width: "120px",
  },
};

export default Preloader