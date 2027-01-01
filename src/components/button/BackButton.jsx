import React from "react";
import { ButtonBase } from "@material-ui/core";
import ArrowBackIcon from "@material-ui/icons/ArrowBack";
import { useTheme } from "@material-ui/core/styles";

function BackButton({clickHandler, name}) {
  const theme = useTheme();
  return (
    <ButtonBase
      onClick={clickHandler}
      style={{ color: theme.palette.primary.main, marginBottom: 20 }}
    >
      <ArrowBackIcon fontSize="small" />{" "}
      <span className="jobNav">{name}</span>
    </ButtonBase>
  );
}

export default BackButton;
