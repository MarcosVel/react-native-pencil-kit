function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
import { forwardRef, useImperativeHandle, useRef } from 'react';
import { findNodeHandle, processColor, Text } from 'react-native';
import NativeRNPencilKitUtil from '../spec/NativeRNPencilKitUtil';
import NativePencilKitView, { Commands } from '../spec/RNPencilKitNativeComponent';
import { PencilKitUtil } from '../util/PencilKitUtil';
function PencilKitComponent({
  alwaysBounceHorizontal = true,
  alwaysBounceVertical = true,
  isRulerActive = false,
  drawingPolicy = 'default',
  backgroundColor,
  isOpaque = true,
  onToolPickerFramesObscuredDidChange,
  onToolPickerIsRulerActiveDidChange,
  onToolPickerSelectedToolDidChange,
  onToolPickerVisibilityDidChange,
  onCanvasViewDidBeginUsingTool,
  onCanvasViewDidEndUsingTool,
  onCanvasViewDidFinishRendering,
  onCanvasViewDrawingDidChange,
  ...rest
}, ref) {
  const nativeRef = useRef(null);
  useImperativeHandle(ref, () => ({
    clear: () => Commands.clear(nativeRef.current),
    showToolPicker: () => Commands.showToolPicker(nativeRef.current),
    hideToolPicker: () => Commands.hideToolPicker(nativeRef.current),
    redo: () => Commands.redo(nativeRef.current),
    undo: () => Commands.undo(nativeRef.current),
    saveDrawing: async path => {
      const handle = findNodeHandle(nativeRef.current) ?? -1;
      return NativeRNPencilKitUtil.saveDrawing(handle, path);
    },
    loadDrawing: async path => {
      const handle = findNodeHandle(nativeRef.current) ?? -1;
      return NativeRNPencilKitUtil.loadDrawing(handle, path);
    },
    getBase64Data: async () => {
      const handle = findNodeHandle(nativeRef.current) ?? -1;
      return NativeRNPencilKitUtil.getBase64Data(handle);
    },
    getBase64PngData: async ({
      scale = 0
    } = {
      scale: 0
    }) => {
      const handle = findNodeHandle(nativeRef.current) ?? -1;
      return NativeRNPencilKitUtil.getBase64PngData(handle, scale).then(d => `data:image/png;base64,${d}`);
    },
    getBase64JpegData: async ({
      scale = 0,
      compression = 0
    } = {
      scale: 0,
      compression: 0
    }) => {
      const handle = findNodeHandle(nativeRef.current) ?? -1;
      return NativeRNPencilKitUtil.getBase64JpegData(handle, scale, compression).then(d => `data:image/jpeg;base64,${d}`);
    },
    loadBase64Data: async base64 => {
      const handle = findNodeHandle(nativeRef.current) ?? -1;
      return NativeRNPencilKitUtil.loadBase64Data(handle, base64);
    },
    getDrawingBounds: async () => {
      const handle = findNodeHandle(nativeRef.current) ?? -1;
      return NativeRNPencilKitUtil.getDrawingBounds(handle);
    },
    transformDrawing: async ({
      a = 1,
      b = 0,
      c = 0,
      d = 1,
      tx = 0,
      ty = 0
    }) => {
      const handle = findNodeHandle(nativeRef.current) ?? -1;
      return NativeRNPencilKitUtil.transformDrawing(handle, a, b, c, d, tx, ty);
    },
    setTool: ({
      color,
      toolType,
      width
    }) => Commands.setTool(nativeRef.current, toolType, width ?? 0, color ? processColor(color) : 0)
  }), []);
  if (!PencilKitUtil.isPencilKitAvailable()) {
    return /*#__PURE__*/React.createElement(Text, null, "This iOS version doesn't support pencilkit. The minimum requirement is 14.0");
  }
  return /*#__PURE__*/React.createElement(NativePencilKitView, _extends({
    ref: nativeRef,
    alwaysBounceHorizontal,
    alwaysBounceVertical,
    isRulerActive,
    drawingPolicy,
    canvasBackgroundColor: processColor(backgroundColor),
    isOpaque,
    onToolPickerFramesObscuredDidChange,
    onToolPickerIsRulerActiveDidChange,
    onToolPickerSelectedToolDidChange,
    onToolPickerVisibilityDidChange,
    onCanvasViewDidBeginUsingTool,
    onCanvasViewDidEndUsingTool,
    onCanvasViewDidFinishRendering,
    onCanvasViewDrawingDidChange
  }, rest));
}
export const PencilKit = /*#__PURE__*/forwardRef(PencilKitComponent);
//# sourceMappingURL=PencilKit.ios.js.map