import React, {
  useState,
  useCallback,
  useEffect,
  useRef,
  useMemo,
} from "react";
// import { messsage} from "antd";
import show from "../../utils/show";
import { CopyToClipboard } from "react-copy-to-clipboard";
import { useLang } from "../../i18n";

// const show = messsage

// import './CopyBox.less'
// import  {log} from ''
interface Props {
  text: string;
  successMessage?: string;
  children?: React.ReactNode;
}

const CopyBox: React.FC<Props> = (props: Props) => {
  const { t } = useLang();
  return (
    <CopyToClipboard
      text={props?.text}
      onCopy={() => {
        if (props?.text) {
          show.success(props?.successMessage || t.copied);
        }
      }}
    >
      {props.children || <span>{t.copy}</span>}
      {/* <span>复制</span> */}
    </CopyToClipboard>
  );
};

export default CopyBox;
