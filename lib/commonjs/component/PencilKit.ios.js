"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.PencilKit = void 0;
var _react = require("react");
var _reactNative = require("react-native");
var _NativeRNPencilKitUtil = _interopRequireDefault(require("../spec/NativeRNPencilKitUtil"));
var _RNPencilKitNativeComponent = _interopRequireWildcard(require("../spec/RNPencilKitNativeComponent"));
var _PencilKitUtil = require("../util/PencilKitUtil");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && {}.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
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
  const nativeRef = (0, _react.useRef)(null);
  (0, _react.useImperativeHandle)(ref, () => ({
    clear: () => _RNPencilKitNativeComponent.Commands.clear(nativeRef.current),
    showToolPicker: () => _RNPencilKitNativeComponent.Commands.showToolPicker(nativeRef.current),
    hideToolPicker: () => _RNPencilKitNativeComponent.Commands.hideToolPicker(nativeRef.current),
    redo: () => _RNPencilKitNativeComponent.Commands.redo(nativeRef.current),
    undo: () => _RNPencilKitNativeComponent.Commands.undo(nativeRef.current),
    saveDrawing: async path => {
      const handle = (0, _reactNative.findNodeHandle)(nativeRef.current) ?? -1;
      return _NativeRNPencilKitUtil.default.saveDrawing(handle, path);
    },
    loadDrawing: async path => {
      const handle = (0, _reactNative.findNodeHandle)(nativeRef.current) ?? -1;
      return _NativeRNPencilKitUtil.default.loadDrawing(handle, path);
    },
    getBase64Data: async () => {
      const handle = (0, _reactNative.findNodeHandle)(nativeRef.current) ?? -1;
      return _NativeRNPencilKitUtil.default.getBase64Data(handle);
    },
    getBase64PngData: async ({
      scale = 0
    } = {
      scale: 0
    }) => {
      const handle = (0, _reactNative.findNodeHandle)(nativeRef.current) ?? -1;
      return _NativeRNPencilKitUtil.default.getBase64PngData(handle, scale).then(d => `data:image/png;base64,${d}`);
    },
    getBase64JpegData: async ({
      scale = 0,
      compression = 0
    } = {
      scale: 0,
      compression: 0
    }) => {
      const handle = (0, _reactNative.findNodeHandle)(nativeRef.current) ?? -1;
      return _NativeRNPencilKitUtil.default.getBase64JpegData(handle, scale, compression).then(d => `data:image/jpeg;base64,${d}`);
    },
    loadBase64Data: async base64 => {
      const handle = (0, _reactNative.findNodeHandle)(nativeRef.current) ?? -1;
      return _NativeRNPencilKitUtil.default.loadBase64Data(handle, base64);
    },
    getDrawingBounds: async () => {
      const handle = (0, _reactNative.findNodeHandle)(nativeRef.current) ?? -1;
      return _NativeRNPencilKitUtil.default.getDrawingBounds(handle);
    },
    transformDrawing: async ({
      a = 1,
      b = 0,
      c = 0,
      d = 1,
      tx = 0,
      ty = 0
    }) => {
      const handle = (0, _reactNative.findNodeHandle)(nativeRef.current) ?? -1;
      return _NativeRNPencilKitUtil.default.transformDrawing(handle, a, b, c, d, tx, ty);
    },
    setTool: ({
      color,
      toolType,
      width
    }) => _RNPencilKitNativeComponent.Commands.setTool(nativeRef.current, toolType, width ?? 0, color ? (0, _reactNative.processColor)(color) : 0)
  }), []);
  if (!_PencilKitUtil.PencilKitUtil.isPencilKitAvailable()) {
    return /*#__PURE__*/React.createElement(_reactNative.Text, null, "This iOS version doesn't support pencilkit. The minimum requirement is 14.0");
  }
  return /*#__PURE__*/React.createElement(_RNPencilKitNativeComponent.default, _extends({
    ref: nativeRef,
    alwaysBounceHorizontal,
    alwaysBounceVertical,
    isRulerActive,
    drawingPolicy,
    canvasBackgroundColor: (0, _reactNative.processColor)(backgroundColor),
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
const PencilKit = exports.PencilKit = /*#__PURE__*/(0, _react.forwardRef)(PencilKitComponent);
//# sourceMappingURL=PencilKit.ios.js.map