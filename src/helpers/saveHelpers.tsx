import * as FileSystem from "expo-file-system";

export async function saveToDownloads(uri: string, fileName: string) {
  const permissions =
    await FileSystem.StorageAccessFramework.requestDirectoryPermissionsAsync();

  if (!permissions.granted) {
    throw new Error("Permission not granted to access storage");
  }

  const base64 = await FileSystem.readAsStringAsync(uri, {
    encoding: FileSystem.EncodingType.Base64,
  });

  const newUri = await FileSystem.StorageAccessFramework.createFileAsync(
    permissions.directoryUri,
    fileName,
    "application/pdf"
  );

  await FileSystem.writeAsStringAsync(newUri, base64, {
    encoding: FileSystem.EncodingType.Base64,
  });

  console.log("✅ PDF saved in Downloads:", newUri);
  return newUri;
}
