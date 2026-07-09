import Taro from '@tarojs/taro'

declare const __CLOUD_ENV_ID__: string

/**
 * 上传头像到微信云托管对象存储
 * 路径规则：avatars/{openId}/{openId}_avatar.{ext}
 * 同一用户每次上传都覆盖同一个文件，不产生垃圾数据
 * @param localPath 本地临时文件路径（通过 chooseImage 获取）
 * @param openId    用户微信 openId，作为目录和文件名标识
 * @returns         云存储 fileID（格式：cloud://env/avatars/{openId}/{openId}_avatar.ext）
 */
export async function uploadImage(localPath: string, openId: string): Promise<string> {
  if (!openId) throw new Error('[uploadImage] openId 不能为空')
  const ext = localPath.split('.').pop()?.toLowerCase() || 'jpg'
  const cloudPath = `avatars/${openId}/${openId}_avatar.${ext}`
  console.log('[uploadImage] cloudPath:', cloudPath)
  return new Promise((resolve, reject) => {
    Taro.cloud.uploadFile({
      cloudPath,
      filePath: localPath,
      config: {
        env: __CLOUD_ENV_ID__,
      },
      success(res) {
        resolve(res.fileID)
      },
      fail(err) {
        console.error('[uploadImage] 上传失败', err)
        reject(err)
      },
    })
  })
}

