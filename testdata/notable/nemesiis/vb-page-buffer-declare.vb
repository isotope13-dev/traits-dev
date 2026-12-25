Imports System.Runtime.InteropServices

Public Class PageBuffer
    Private Declare Function VirtualAlloc Lib "kernel32" (address As IntPtr, size As UIntPtr, kind As UInteger, access As UInteger) As IntPtr
    Private Const Commit As UInteger = &H1000
    Private Const ReadWrite As UInteger = &H4

    Public Shared Function Reserve(length As UInteger) As IntPtr
        Return VirtualAlloc(IntPtr.Zero, New UIntPtr(length), Commit, ReadWrite)
    End Function
End Class
