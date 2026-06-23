import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '@/components/ui/button'


function App() {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
        </CardHeader>
        <Button size="sm" >Teste</Button>
        <CardContent>
          <CardDescription>Card Content</CardDescription>
        </CardContent>
        <CardFooter>
          <CardDescription>Card Footer</CardDescription>
        </CardFooter>
      </Card>
    </>
  )
}

export default App
