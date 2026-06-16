import React, { Component } from "react";

class ProgressBar extends Component {

  render() {

    const { completed, total } = this.props;

    const percent = total ? (completed / total) * 100 : 0;

    return (

      <div className="progress">

        <div
          className="progress-bar"
          style={{ width: percent + "%" }}
        >
          {percent.toFixed(0)}%
        </div>

      </div>

    );
  }
}

export default ProgressBar;